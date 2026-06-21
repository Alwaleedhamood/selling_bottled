export type UserRole = "customer" | "admin";
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";
export type PaymentMethod = "cash_on_delivery" | "online";
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export interface User {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  role: UserRole;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Company {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  logo_url: string | null;
  website: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  name_ar: string | null;
  slug: string;
  description: string | null;
  icon: string | null;
  created_at: string;
}

export interface Product {
  id: string;
  company_id: string;
  category_id: string | null;
  product_subtype: string | null;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  bottle_size_ml: number;
  price: number;
  compare_at_price: number | null;
  stock: number;
  is_featured: boolean;
  is_on_offer: boolean;
  offer_label: string | null;
  delivery_areas: string[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
  company?: Company;
  category?: Category;
}

export interface Address {
  id: string;
  user_id: string;
  label: string;
  full_name: string;
  phone: string;
  governorate: string;
  wilayat: string;
  area: string;
  street: string | null;
  building: string | null;
  notes: string | null;
  is_default: boolean;
  created_at: string;
}

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
  created_at: string;
  updated_at: string;
  product?: Product;
}

export interface Order {
  id: string;
  order_number: string;
  user_id: string;
  status: OrderStatus;
  subtotal: number;
  delivery_fee: number;
  total: number;
  delivery_full_name: string;
  delivery_phone: string;
  delivery_governorate: string;
  delivery_wilayat: string;
  delivery_area: string;
  delivery_street: string | null;
  delivery_building: string | null;
  delivery_notes: string | null;
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
  payment?: Payment;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  company_name: string;
  bottle_size_ml: number;
  unit_price: number;
  quantity: number;
  total_price: number;
  created_at: string;
}

export interface Payment {
  id: string;
  order_id: string;
  method: PaymentMethod;
  status: PaymentStatus;
  amount: number;
  transaction_id: string | null;
  paid_at: string | null;
  created_at: string;
}

export interface ProductFilters {
  search?: string;
  companyIds?: string[];
  bottleSizes?: number[];
  minPrice?: number;
  maxPrice?: number;
  onOfferOnly?: boolean;
  deliveryArea?: string;
  categoryId?: string;
  sort?: "price_asc" | "price_desc" | "newest" | "popular";
}

export interface CartLineItem {
  product: Product;
  quantity: number;
}

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  governorate: string;
  wilayat: string;
  area: string;
  street: string;
  building: string;
  notes: string;
  paymentMethod: PaymentMethod;
}

export interface SalesReport {
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  topProducts: { name: string; quantity: number; revenue: number }[];
  topCompanies: { name: string; revenue: number; orders: number }[];
  ordersByStatus: Record<OrderStatus, number>;
  revenueByMonth: { month: string; revenue: number; orders: number }[];
}
