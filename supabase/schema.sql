-- Global Cart — schema, storage and row level security.
-- Run this in the Supabase SQL editor (or `supabase db reset` locally).

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------- tables ----

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  icon text
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  price numeric(10,2) not null check (price >= 0),
  category_id uuid references categories(id) on delete set null,
  images text[] default '{}',
  stock integer not null default 0 check (stock >= 0),
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  address text not null,
  zone text,
  notes text,
  payment_method text not null default 'cod' check (payment_method in ('cod', 'transfer')),
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'delivered', 'cancelled')),
  total numeric(10,2) not null check (total >= 0),
  created_at timestamptz not null default now()
);

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(10,2) not null check (unit_price >= 0)
);

create index if not exists products_category_id_idx on products (category_id);
create index if not exists products_created_at_idx on products (created_at desc);
create index if not exists orders_created_at_idx on orders (created_at desc);
create index if not exists order_items_order_id_idx on order_items (order_id);

-- ------------------------------------------------------------------ rls -----

alter table categories  enable row level security;
alter table products    enable row level security;
alter table orders      enable row level security;
alter table order_items enable row level security;

-- Catalog: world readable, staff-only writes.
drop policy if exists "categories are public" on categories;
create policy "categories are public"
  on categories for select using (true);

drop policy if exists "staff manage categories" on categories;
create policy "staff manage categories"
  on categories for all to authenticated using (true) with check (true);

drop policy if exists "products are public" on products;
create policy "products are public"
  on products for select using (true);

drop policy if exists "staff manage products" on products;
create policy "staff manage products"
  on products for all to authenticated using (true) with check (true);

-- Orders: anyone may place one, only staff may read or update them.
drop policy if exists "anyone can place an order" on orders;
create policy "anyone can place an order"
  on orders for insert to anon, authenticated with check (true);

drop policy if exists "staff read orders" on orders;
create policy "staff read orders"
  on orders for select to authenticated using (true);

drop policy if exists "staff update orders" on orders;
create policy "staff update orders"
  on orders for update to authenticated using (true) with check (true);

drop policy if exists "anyone can add order items" on order_items;
create policy "anyone can add order items"
  on order_items for insert to anon, authenticated with check (true);

drop policy if exists "staff read order items" on order_items;
create policy "staff read order items"
  on order_items for select to authenticated using (true);

-- -------------------------------------------------------------- storage -----

-- Product photos live in the `Images` bucket (created in the dashboard).
-- It must be public so <Image> can render the URLs without signing.
insert into storage.buckets (id, name, public)
values ('Images', 'Images', true)
on conflict (id) do update set public = true;

drop policy if exists "product images are public" on storage.objects;
create policy "product images are public"
  on storage.objects for select
  using (bucket_id = 'Images');

drop policy if exists "staff upload product images" on storage.objects;
create policy "staff upload product images"
  on storage.objects for all to authenticated
  using (bucket_id = 'Images')
  with check (bucket_id = 'Images');

-- ------------------------------------------------------------ place_order ---

-- Customers may insert an order but may not read one back, so PostgREST's
-- `insert(...).select()` (INSERT ... RETURNING) trips the missing SELECT policy.
-- This function is the checkout path instead: one transaction, so an order can
-- never be left without its items, and prices are read from `products` here
-- rather than trusted from the browser.
create or replace function public.place_order(
  p_customer_name  text,
  p_phone          text,
  p_address        text,
  p_zone           text,
  p_notes          text,
  p_payment_method text,
  p_items          jsonb
)
returns table (order_id uuid, order_total numeric)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_order_id uuid;
  v_total    numeric(10,2);
  v_lines    jsonb;
begin
  if coalesce(length(btrim(p_customer_name)), 0) < 2 then
    raise exception 'A name is required.';
  end if;
  if coalesce(length(btrim(p_address)), 0) < 5 then
    raise exception 'A delivery address is required.';
  end if;
  if p_payment_method not in ('cod', 'transfer') then
    raise exception 'Unknown payment method.';
  end if;
  if p_items is null or jsonb_array_length(p_items) = 0 then
    raise exception 'The cart is empty.';
  end if;

  -- Quantities are clamped, and prices come from `products` — never the payload.
  select coalesce(
           jsonb_agg(jsonb_build_object(
             'product_id', p.id,
             'quantity',   least(99, greatest(1, (item->>'quantity')::integer)),
             'unit_price', p.price
           )),
           '[]'::jsonb
         )
    into v_lines
    from jsonb_array_elements(p_items) as item
    join products p on p.id = (item->>'product_id')::uuid;

  if jsonb_array_length(v_lines) <> jsonb_array_length(p_items) then
    raise exception 'One of the items is no longer available.';
  end if;

  select sum((l->>'quantity')::integer * (l->>'unit_price')::numeric)
    into v_total
    from jsonb_array_elements(v_lines) as l;

  insert into orders (customer_name, phone, address, zone, notes, payment_method, total)
  values (btrim(p_customer_name), btrim(p_phone), btrim(p_address),
          nullif(btrim(coalesce(p_zone, '')), ''), nullif(btrim(coalesce(p_notes, '')), ''),
          p_payment_method, v_total)
  returning id into v_order_id;

  insert into order_items (order_id, product_id, quantity, unit_price)
  select v_order_id,
         (l->>'product_id')::uuid,
         (l->>'quantity')::integer,
         (l->>'unit_price')::numeric
    from jsonb_array_elements(v_lines) as l;

  return query select v_order_id, v_total;
end;
$$;

revoke all on function public.place_order(text, text, text, text, text, text, jsonb) from public;
grant execute on function public.place_order(text, text, text, text, text, text, jsonb)
  to anon, authenticated;
