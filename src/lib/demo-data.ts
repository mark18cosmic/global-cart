import type { Category, Product } from './types';

/**
 * Fallback catalog used when Supabase env vars are missing, so `npm run dev`
 * shows a populated storefront on first run. `supabase/seed.sql` mirrors this
 * exactly (same ids), so switching to a real project changes nothing visually.
 */

export const demoCategories: Category[] = [
  { id: '11111111-1111-4111-8111-000000000001', name: 'Fitness', slug: 'fitness', icon: 'dumbbell' },
  { id: '11111111-1111-4111-8111-000000000002', name: 'Gadgets', slug: 'gadgets', icon: 'headphones' },
  { id: '11111111-1111-4111-8111-000000000003', name: 'Household', slug: 'household', icon: 'home' },
  { id: '11111111-1111-4111-8111-000000000004', name: 'Gifts', slug: 'gifts', icon: 'gift' },
];

const at = (days: number) =>
  new Date(Date.UTC(2026, 6, 1) - days * 86_400_000).toISOString();

export const demoProducts: Product[] = [
  {
    id: '22222222-2222-4222-8222-000000000001',
    name: 'Motorised Treadmill T900',
    slug: 'motorised-treadmill-t900',
    description:
      'Foldable 2.5HP motorised treadmill with 12 preset programs, LED display and a remote engine control. Max user load 120kg. Delivered and set up inside your apartment at no extra cost.',
    price: 8950,
    category_id: demoCategories[0].id,
    images: ['/products/treadmill.svg', '/products/treadmill-2.svg'],
    stock: 6,
    is_featured: true,
    created_at: at(1),
  },
  {
    id: '22222222-2222-4222-8222-000000000002',
    name: 'Adjustable Dumbbell Set 24kg',
    slug: 'adjustable-dumbbell-set-24kg',
    description:
      'Pair of quick-lock adjustable dumbbells, 2.5kg to 12kg each side. Swap weights in one twist — replaces a whole rack in the corner of a Male’ apartment.',
    price: 2450,
    category_id: demoCategories[0].id,
    images: ['/products/dumbbells.svg', '/products/dumbbells-2.svg'],
    stock: 14,
    is_featured: true,
    created_at: at(4),
  },
  {
    id: '22222222-2222-4222-8222-000000000003',
    name: 'Magnetic Exercise Bike X5',
    slug: 'magnetic-exercise-bike-x5',
    description:
      'Silent magnetic resistance bike with 8 tension levels and an LCD tracking speed, distance and calories. Compact frame, folds flat against a wall.',
    price: 4200,
    category_id: demoCategories[0].id,
    images: ['/products/exercise-bike.svg', '/products/exercise-bike-2.svg'],
    stock: 4,
    is_featured: false,
    created_at: at(9),
  },
  {
    id: '22222222-2222-4222-8222-000000000004',
    name: 'Wireless Earbuds Pro ANC',
    slug: 'wireless-earbuds-pro-anc',
    description:
      'Active noise cancelling earbuds with 32 hours total playback, Bluetooth 5.3 and a USB-C charging case. Comes with three ear tip sizes.',
    price: 890,
    category_id: demoCategories[1].id,
    images: ['/products/earbuds.svg', '/products/earbuds-2.svg'],
    stock: 30,
    is_featured: true,
    created_at: at(2),
  },
  {
    id: '22222222-2222-4222-8222-000000000005',
    name: 'Smart Watch Series 9',
    slug: 'smart-watch-series-9',
    description:
      'Full touch AMOLED smart watch with heart rate, SpO2 and sleep tracking, plus Bluetooth calling. Two straps in the box — silicone and metal.',
    price: 1290,
    category_id: demoCategories[1].id,
    images: ['/products/smart-watch.svg', '/products/smart-watch-2.svg'],
    stock: 22,
    is_featured: false,
    created_at: at(6),
  },
  {
    id: '22222222-2222-4222-8222-000000000006',
    name: 'Portable Juice Blender 500ml',
    slug: 'portable-juice-blender-500ml',
    description:
      'Rechargeable USB-C blender bottle with six stainless blades. Blend a smoothie in 40 seconds and drink straight from the jar.',
    price: 450,
    category_id: demoCategories[2].id,
    images: ['/products/blender.svg', '/products/blender-2.svg'],
    stock: 40,
    is_featured: false,
    created_at: at(11),
  },
  {
    id: '22222222-2222-4222-8222-000000000007',
    name: 'Digital Air Fryer 6L',
    slug: 'digital-air-fryer-6l',
    description:
      'Family size 6 litre air fryer with 8 presets and a digital touch panel. Non-stick removable basket, dishwasher safe. One year warranty.',
    price: 1850,
    category_id: demoCategories[2].id,
    images: ['/products/air-fryer.svg', '/products/air-fryer-2.svg'],
    stock: 11,
    is_featured: false,
    created_at: at(7),
  },
  {
    id: '22222222-2222-4222-8222-000000000008',
    name: 'Smart LED Strip Lights 5m',
    slug: 'smart-led-strip-lights-5m',
    description:
      'App and remote controlled RGB strip with music sync mode. Adhesive backing, cuttable every 10cm — perfect behind a TV or bed frame.',
    price: 320,
    category_id: demoCategories[2].id,
    images: ['/products/led-strip.svg', '/products/led-strip-2.svg'],
    stock: 55,
    is_featured: false,
    created_at: at(13),
  },
  {
    id: '22222222-2222-4222-8222-000000000009',
    name: 'Rechargeable Neck & Shoulder Massager',
    slug: 'rechargeable-neck-shoulder-massager',
    description:
      'Cordless shiatsu massager with heat and three intensity levels. Gift wrapped free on request — our most requested gift item.',
    price: 690,
    category_id: demoCategories[3].id,
    images: ['/products/massager.svg', '/products/massager-2.svg'],
    stock: 18,
    is_featured: false,
    created_at: at(5),
  },
  {
    id: '22222222-2222-4222-8222-000000000010',
    name: 'Surprise Gift Hamper',
    slug: 'surprise-gift-hamper',
    description:
      'Curated hamper of five small gadgets and treats, wrapped and delivered with a handwritten note. Tell us the occasion and we build it around it.',
    price: 750,
    category_id: demoCategories[3].id,
    images: ['/products/gift-box.svg', '/products/gift-box-2.svg'],
    stock: 9,
    is_featured: false,
    created_at: at(3),
  },
];
