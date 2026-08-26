-- Global Cart — sample catalog. Mirrors src/lib/demo-data.ts (same ids), so the
-- storefront looks identical whether it reads Supabase or the bundled fallback.
-- Image paths point at /public/products; swap them for Storage URLs once you
-- upload real photos to the `product-images` bucket.

insert into categories (id, name, slug, icon) values
  ('11111111-1111-4111-8111-000000000001', 'Fitness',   'fitness',   'dumbbell'),
  ('11111111-1111-4111-8111-000000000002', 'Gadgets',   'gadgets',   'headphones'),
  ('11111111-1111-4111-8111-000000000003', 'Household', 'household', 'home'),
  ('11111111-1111-4111-8111-000000000004', 'Gifts',     'gifts',     'gift')
on conflict (id) do update
  set name = excluded.name, slug = excluded.slug, icon = excluded.icon;

insert into products (id, name, slug, description, price, category_id, images, stock, is_featured) values
  ('22222222-2222-4222-8222-000000000001',
   'Motorised Treadmill T900', 'motorised-treadmill-t900',
   'Foldable 2.5HP motorised treadmill with 12 preset programs, LED display and a remote engine control. Max user load 120kg. Delivered and set up inside your apartment at no extra cost.',
   8950, '11111111-1111-4111-8111-000000000001',
   array['/products/treadmill.svg','/products/treadmill-2.svg'], 6, true),

  ('22222222-2222-4222-8222-000000000002',
   'Adjustable Dumbbell Set 24kg', 'adjustable-dumbbell-set-24kg',
   'Pair of quick-lock adjustable dumbbells, 2.5kg to 12kg each side. Swap weights in one twist — replaces a whole rack in the corner of a Male’ apartment.',
   2450, '11111111-1111-4111-8111-000000000001',
   array['/products/dumbbells.svg','/products/dumbbells-2.svg'], 14, true),

  ('22222222-2222-4222-8222-000000000003',
   'Magnetic Exercise Bike X5', 'magnetic-exercise-bike-x5',
   'Silent magnetic resistance bike with 8 tension levels and an LCD tracking speed, distance and calories. Compact frame, folds flat against a wall.',
   4200, '11111111-1111-4111-8111-000000000001',
   array['/products/exercise-bike.svg','/products/exercise-bike-2.svg'], 4, false),

  ('22222222-2222-4222-8222-000000000004',
   'Wireless Earbuds Pro ANC', 'wireless-earbuds-pro-anc',
   'Active noise cancelling earbuds with 32 hours total playback, Bluetooth 5.3 and a USB-C charging case. Comes with three ear tip sizes.',
   890, '11111111-1111-4111-8111-000000000002',
   array['/products/earbuds.svg','/products/earbuds-2.svg'], 30, true),

  ('22222222-2222-4222-8222-000000000005',
   'Smart Watch Series 9', 'smart-watch-series-9',
   'Full touch AMOLED smart watch with heart rate, SpO2 and sleep tracking, plus Bluetooth calling. Two straps in the box — silicone and metal.',
   1290, '11111111-1111-4111-8111-000000000002',
   array['/products/smart-watch.svg','/products/smart-watch-2.svg'], 22, false),

  ('22222222-2222-4222-8222-000000000006',
   'Portable Juice Blender 500ml', 'portable-juice-blender-500ml',
   'Rechargeable USB-C blender bottle with six stainless blades. Blend a smoothie in 40 seconds and drink straight from the jar.',
   450, '11111111-1111-4111-8111-000000000003',
   array['/products/blender.svg','/products/blender-2.svg'], 40, false),

  ('22222222-2222-4222-8222-000000000007',
   'Digital Air Fryer 6L', 'digital-air-fryer-6l',
   'Family size 6 litre air fryer with 8 presets and a digital touch panel. Non-stick removable basket, dishwasher safe. One year warranty.',
   1850, '11111111-1111-4111-8111-000000000003',
   array['/products/air-fryer.svg','/products/air-fryer-2.svg'], 11, false),

  ('22222222-2222-4222-8222-000000000008',
   'Smart LED Strip Lights 5m', 'smart-led-strip-lights-5m',
   'App and remote controlled RGB strip with music sync mode. Adhesive backing, cuttable every 10cm — perfect behind a TV or bed frame.',
   320, '11111111-1111-4111-8111-000000000003',
   array['/products/led-strip.svg','/products/led-strip-2.svg'], 55, false),

  ('22222222-2222-4222-8222-000000000009',
   'Rechargeable Neck & Shoulder Massager', 'rechargeable-neck-shoulder-massager',
   'Cordless shiatsu massager with heat and three intensity levels. Gift wrapped free on request — our most requested gift item.',
   690, '11111111-1111-4111-8111-000000000004',
   array['/products/massager.svg','/products/massager-2.svg'], 18, false),

  ('22222222-2222-4222-8222-000000000010',
   'Surprise Gift Hamper', 'surprise-gift-hamper',
   'Curated hamper of five small gadgets and treats, wrapped and delivered with a handwritten note. Tell us the occasion and we build it around it.',
   750, '11111111-1111-4111-8111-000000000004',
   array['/products/gift-box.svg','/products/gift-box-2.svg'], 9, false)
on conflict (id) do update set
  name        = excluded.name,
  slug        = excluded.slug,
  description = excluded.description,
  price       = excluded.price,
  category_id = excluded.category_id,
  images      = excluded.images,
  stock       = excluded.stock,
  is_featured = excluded.is_featured;
