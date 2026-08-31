# Global Cart

Mobile-first storefront for a Male'-based shop that sells through Facebook and phone.
One continuous shopping page, MVR pricing, and WhatsApp-first ordering — cash on
delivery or bank transfer, no online payment gateway.

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Supabase · Vercel

---

## Run it

The app ships with a bundled demo catalog, so it works before Supabase exists.

### Docker / OrbStack (what's running now)

```bash
docker compose up -d          # http://localhost:3410
docker compose logs -f web
docker compose down
```

Ports 3000/3400 were already taken on this machine, hence 3410 — change the
`ports:` mapping in `docker-compose.yml` if you want a different one.

### Local Node

```bash
npm install
cp .env.example .env.local
npm run dev                   # http://localhost:3000
```

---

## Connect Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Storage → create a bucket named `Images` (the schema makes it public).
3. SQL editor → run `supabase/schema.sql` (tables, RLS, storage policies).
4. SQL editor → run `supabase/seed.sql` (categories + 10 sample products).
5. Put the project URL and publishable (anon) key into `.env.local`:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_...
   ```

6. Authentication → Users → add a staff user, then sign in at `/admin/login`.

With the vars blank the site runs in **demo mode**: the bundled catalog renders and
checkout still produces an order reference and a WhatsApp message, but nothing is
persisted. Add the vars and the same screens read and write Postgres.

### Row level security

| Table | Public | Authenticated (staff) |
| --- | --- | --- |
| `categories`, `products` | read | full write |
| `orders`, `order_items` | insert only | read + update |
| `Images` bucket | read | upload |

---

## How ordering works

1. Customer fills the cart (client-side, `zustand` + localStorage — no login).
2. `/checkout` collects name, phone, address, zone, notes and a payment method.
3. `placeOrder` (server action) **re-reads prices from the database** — the total can
   never be set from the browser — then inserts `orders` + `order_items`.
4. The confirmation screen shows the reference (`GC-XXXXXX`), the payment
   instructions, and opens WhatsApp to **746 9944** after a short countdown with the
   whole order pre-filled. The customer can cancel the countdown and tap the button
   themselves.
5. Bank-transfer orders are told to send the slip to the same chat; COD orders are
   told what cash to have ready.

Every page also carries a direct call button and a floating WhatsApp shortcut —
plenty of customers will skip the cart entirely.

Change the phone numbers in one place: `NEXT_PUBLIC_SHOP_PHONE` /
`NEXT_PUBLIC_WHATSAPP_NUMBER`, with the display format in `src/lib/config.ts`.
Bank details and delivery zones live in the same file.

---

## Admin

`/admin` is gated by Supabase Auth (enforced in `src/middleware.ts`).

- `/admin` — dashboard: order count, order value, products live, low stock, plus the
  orders still waiting to be confirmed
- `/admin/orders` — the order queue. Filter by status, search by name / phone /
  `GC-` reference, call or WhatsApp the customer in one tap, and move an order
  along with a single **Mark confirmed → Mark delivered** button. Status writes are
  optimistic and roll back if Supabase rejects them.
- `/admin/products` — add, edit and delete products. Star toggles the homepage hero
  without opening the form; photo uploads go straight to the `Images` Storage bucket
  and the first photo becomes the cover.
- `/admin/categories` — add, rename (click the name, it saves on blur) and delete the
  filter chips customers tap on the storefront.

---

## Deploy to Vercel

1. Push the repo and import it in Vercel.
2. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
   `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SHOP_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`.
3. Deploy. `next.config.mjs` whitelists your Supabase storage host for `next/image`
   automatically from the URL.

`NEXT_PUBLIC_SITE_URL` may be omitted on Vercel — `src/lib/config.ts` falls back to
`VERCEL_PROJECT_PRODUCTION_URL`. Set it once you point a custom domain at the shop.

---

## Layout

```
src/
  app/
    page.tsx                 hero, marquee, categories, catalog, steps, reviews
    product/[slug]/          detail, gallery, mobile buy bar
    checkout/                form, server action, WhatsApp hand-off
    admin/                   login, dashboard, orders, products, categories
    sitemap.ts robots.ts opengraph-image.tsx
  components/                storefront + admin UI
  lib/                       config, catalog reads, formatting, WhatsApp messages
  store/cart.ts              zustand cart, persisted to localStorage
supabase/
  schema.sql                 tables, RLS, `Images` storage policies
  seed.sql                   sample catalog (mirrors src/lib/demo-data.ts)
```

## Notes

- Sample product images are neutral placeholder SVGs in `public/products/`.
  Replace them with real photos through the admin uploader.
- Prices are formatted as `MVR 8,950` throughout (`src/lib/format.ts`).
- `npm run typecheck` and `npm run build` both pass.
