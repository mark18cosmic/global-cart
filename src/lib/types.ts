export type Category = {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  category_id: string | null;
  images: string[];
  stock: number;
  is_featured: boolean;
  created_at: string;
};

export type ProductWithCategory = Product & { category: Category | null };

export type OrderStatus = 'pending' | 'confirmed' | 'delivered' | 'cancelled';

export type Order = {
  id: string;
  customer_name: string;
  phone: string;
  address: string;
  zone: string | null;
  notes: string | null;
  payment_method: 'cod' | 'transfer';
  status: OrderStatus;
  total: number;
  created_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string | null;
  quantity: number;
  unit_price: number;
};

export type OrderWithItems = Order & {
  order_items: (OrderItem & { product: Pick<Product, 'name' | 'slug'> | null })[];
};
