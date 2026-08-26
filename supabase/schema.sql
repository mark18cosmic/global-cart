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

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "product images are public" on storage.objects;
create policy "product images are public"
  on storage.objects for select
  using (bucket_id = 'product-images');

drop policy if exists "staff upload product images" on storage.objects;
create policy "staff upload product images"
  on storage.objects for all to authenticated
  using (bucket_id = 'product-images')
  with check (bucket_id = 'product-images');
