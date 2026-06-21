import type { Category, Company, Order, OrderItem, Payment, Product } from "@/lib/types/database";
import { DEFAULT_CATEGORY_ID, DEFAULT_COMPANY_ID } from "@/lib/constants";
import {
  filterProductsList,
  getProductBySlugFromList,
  getSearchSuggestionsFromList,
  type ProductFilterOptions,
} from "@/lib/product-filters";

export const sampleCompanies: Company[] = [
  {
    id: DEFAULT_COMPANY_ID,
    name: "AquaOman",
    slug: "aquaoman",
    description: "شركة AquaOman للمياه المعبأة — ماء نقي من ينابيع عُمان الطبيعية.",
    logo_url: "/images/brands/aquaoman.svg",
    website: null,
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
];

export const sampleCategories: Category[] = [
  {
    id: DEFAULT_CATEGORY_ID,
    name: "Water",
    name_ar: "ماء",
    slug: "water",
    description: "ماء حال ومعدني وغازي وجالون",
    icon: "Droplets",
    created_at: "2024-01-01T00:00:00Z",
  },
];

const companyMap = Object.fromEntries(sampleCompanies.map((c) => [c.id, c]));
const categoryMap = Object.fromEntries(sampleCategories.map((c) => [c.id, c]));

const rawProducts: Product[] = [
  { id: "33333333-3333-3333-3333-333333333301", company_id: DEFAULT_COMPANY_ID, category_id: DEFAULT_CATEGORY_ID, product_subtype: "still", name: "AquaOman Still Water 330ml", slug: "aquaoman-still-330ml", description: "زجاجة 330 مل — مثالية للمدرسة والتنقل.", image_url: "https://images.unsplash.com/photo-1600573472591-ee6d8d8a243a?w=600&h=600&fit=crop", bottle_size_ml: 330, price: 0.12, compare_at_price: null, stock: 1000, is_featured: false, is_on_offer: false, offer_label: null, delivery_areas: ["Muscat", "Seeb", "Muttrah", "Bausher", "Sohar", "Salalah"], is_active: true, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
  { id: "33333333-3333-3333-3333-333333333302", company_id: DEFAULT_COMPANY_ID, category_id: DEFAULT_CATEGORY_ID, product_subtype: "still", name: "AquaOman Still Water 500ml", slug: "aquaoman-still-500ml", description: "ماء حال منعش — عبوة 12 زجاجة للاستخدام اليومي.", image_url: "https://images.unsplash.com/photo-1548839140-29a7492991a9?w=600&h=600&fit=crop", bottle_size_ml: 500, price: 1.25, compare_at_price: null, stock: 500, is_featured: true, is_on_offer: false, offer_label: null, delivery_areas: ["Muscat", "Seeb", "Muttrah", "Bausher", "Al Amerat", "Sohar", "Salalah"], is_active: true, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
  { id: "33333333-3333-3333-3333-333333333303", company_id: DEFAULT_COMPANY_ID, category_id: DEFAULT_CATEGORY_ID, product_subtype: "still", name: "AquaOman Still Water 1.5L", slug: "aquaoman-still-1-5l", description: "عبوة عائلية مثالية للمنزل والمكتب.", image_url: "https://images.unsplash.com/photo-1560023900-9298d43345fd?w=600&h=600&fit=crop", bottle_size_ml: 1500, price: 0.45, compare_at_price: 0.55, stock: 800, is_featured: true, is_on_offer: true, offer_label: "وفر 18%", delivery_areas: ["Muscat", "Seeb", "Muttrah", "Bausher", "Al Amerat", "Sohar", "Nizwa", "Salalah"], is_active: true, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
  { id: "33333333-3333-3333-3333-333333333304", company_id: DEFAULT_COMPANY_ID, category_id: DEFAULT_CATEGORY_ID, product_subtype: "still", name: "AquaOman Still Water 5L", slug: "aquaoman-still-5l", description: "عبوة 5 لتر اقتصادية للعائلات — قيمة ممتازة.", image_url: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=600&fit=crop", bottle_size_ml: 5000, price: 0.65, compare_at_price: 0.75, stock: 350, is_featured: true, is_on_offer: true, offer_label: "أفضل قيمة", delivery_areas: ["Muscat", "Seeb", "Muttrah", "Bausher", "Sohar", "Salalah"], is_active: true, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
  { id: "33333333-3333-3333-3333-333333333305", company_id: DEFAULT_COMPANY_ID, category_id: DEFAULT_CATEGORY_ID, product_subtype: "mineral", name: "AquaOman Mineral Water 500ml", slug: "aquaoman-mineral-500ml", description: "ماء معدني طبيعي غني بالمعادن الأساسية.", image_url: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=600&h=600&fit=crop", bottle_size_ml: 500, price: 0.18, compare_at_price: null, stock: 600, is_featured: false, is_on_offer: false, offer_label: null, delivery_areas: ["Muscat", "Nizwa", "Seeb", "Bausher", "Sohar"], is_active: true, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
  { id: "33333333-3333-3333-3333-333333333306", company_id: DEFAULT_COMPANY_ID, category_id: DEFAULT_CATEGORY_ID, product_subtype: "mineral", name: "AquaOman Mineral Water 1.5L", slug: "aquaoman-mineral-1-5l", description: "ماء معدني فاخر بعبوة 1.5 لتر.", image_url: "https://images.unsplash.com/photo-1553361371-9b22f78e09b5?w=600&h=600&fit=crop", bottle_size_ml: 1500, price: 0.35, compare_at_price: 0.42, stock: 450, is_featured: false, is_on_offer: true, offer_label: "عرض رمضان", delivery_areas: ["Muscat", "Nizwa", "Seeb", "Bausher"], is_active: true, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
  { id: "33333333-3333-3333-3333-333333333307", company_id: DEFAULT_COMPANY_ID, category_id: DEFAULT_CATEGORY_ID, product_subtype: "sparkling", name: "AquaOman Sparkling 330ml", slug: "aquaoman-sparkling-330ml", description: "ماء غازي خفيف — صفر سعرات.", image_url: "https://images.unsplash.com/photo-1600573472591-ee6d8d8a243a?w=600&h=600&fit=crop", bottle_size_ml: 330, price: 0.25, compare_at_price: null, stock: 250, is_featured: false, is_on_offer: false, offer_label: null, delivery_areas: ["Muscat", "Seeb", "Muttrah", "Bausher"], is_active: true, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
  { id: "33333333-3333-3333-3333-333333333308", company_id: DEFAULT_COMPANY_ID, category_id: DEFAULT_CATEGORY_ID, product_subtype: "gallon", name: "AquaOman 19L Gallon", slug: "aquaoman-gallon-19l", description: "جالون 19 لتر للمنزل والمكتب — توصيل مجاني في مسقط.", image_url: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=600&fit=crop", bottle_size_ml: 19000, price: 1.5, compare_at_price: null, stock: 200, is_featured: true, is_on_offer: false, offer_label: null, delivery_areas: ["Muscat", "Seeb", "Muttrah", "Bausher", "Al Amerat"], is_active: true, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
];

export const sampleProducts: Product[] = rawProducts.map((p) => ({
  ...p,
  company: companyMap[p.company_id],
  category: p.category_id ? categoryMap[p.category_id] : undefined,
}));

export const sampleOrders: Order[] = [
  {
    id: "44444444-4444-4444-4444-444444444401",
    order_number: "AQ-M3K2P1-A7B2",
    user_id: "user-1",
    status: "delivered",
    subtotal: 3.45,
    delivery_fee: 0,
    total: 3.45,
    delivery_full_name: "Ahmed Al Balushi",
    delivery_phone: "+968 9123 4567",
    delivery_governorate: "Muscat",
    delivery_wilayat: "Seeb",
    delivery_area: "Al Hail",
    delivery_street: "Way 1234",
    delivery_building: "Villa 45",
    delivery_notes: null,
    created_at: "2025-06-01T10:30:00Z",
    updated_at: "2025-06-02T14:00:00Z",
  },
  {
    id: "44444444-4444-4444-4444-444444444402",
    order_number: "AQ-M3K2Q5-C3D4",
    user_id: "user-2",
    status: "out_for_delivery",
    subtotal: 2.15,
    delivery_fee: 0.5,
    total: 2.65,
    delivery_full_name: "Fatima Al Hinai",
    delivery_phone: "+968 9876 5432",
    delivery_governorate: "Dhofar",
    delivery_wilayat: "Salalah",
    delivery_area: "Al Dahariz",
    delivery_street: "Street 18",
    delivery_building: "Apartment 302",
    delivery_notes: "Call before delivery",
    created_at: "2025-06-18T08:15:00Z",
    updated_at: "2025-06-19T09:00:00Z",
  },
  {
    id: "44444444-4444-4444-4444-444444444403",
    order_number: "AQ-M3K2R8-E5F6",
    user_id: "user-3",
    status: "pending",
    subtotal: 5.8,
    delivery_fee: 0,
    total: 5.8,
    delivery_full_name: "Khalid Al Riyami",
    delivery_phone: "+968 9555 1234",
    delivery_governorate: "Ad Dakhiliyah",
    delivery_wilayat: "Nizwa",
    delivery_area: "Farq",
    delivery_street: null,
    delivery_building: "House 12",
    delivery_notes: null,
    created_at: "2025-06-19T16:45:00Z",
    updated_at: "2025-06-19T16:45:00Z",
  },
];

export const sampleOrderItems: OrderItem[] = [
  { id: "oi-1", order_id: "44444444-4444-4444-4444-444444444401", product_id: "33333333-3333-3333-3333-333333333303", product_name: "AquaOman Still Water 1.5L", company_name: "AquaOman", bottle_size_ml: 1500, unit_price: 0.45, quantity: 4, total_price: 1.8, created_at: "2025-06-01T10:30:00Z" },
  { id: "oi-2", order_id: "44444444-4444-4444-4444-444444444401", product_id: "33333333-3333-3333-3333-333333333308", product_name: "AquaOman 19L Gallon", company_name: "AquaOman", bottle_size_ml: 19000, unit_price: 1.5, quantity: 1, total_price: 1.5, created_at: "2025-06-01T10:30:00Z" },
  { id: "oi-3", order_id: "44444444-4444-4444-4444-444444444402", product_id: "33333333-3333-3333-3333-333333333301", product_name: "AquaOman Still Water 330ml", company_name: "AquaOman", bottle_size_ml: 330, unit_price: 0.12, quantity: 10, total_price: 1.2, created_at: "2025-06-18T08:15:00Z" },
  { id: "oi-4", order_id: "44444444-4444-4444-4444-444444444402", product_id: "33333333-3333-3333-3333-333333333303", product_name: "AquaOman Still Water 1.5L", company_name: "AquaOman", bottle_size_ml: 1500, unit_price: 0.45, quantity: 2, total_price: 0.9, created_at: "2025-06-18T08:15:00Z" },
];

export const samplePayments: Payment[] = [
  { id: "pay-1", order_id: "44444444-4444-4444-4444-444444444401", method: "online", status: "paid", amount: 3.45, transaction_id: "TXN-20250601-001", paid_at: "2025-06-01T10:31:00Z", created_at: "2025-06-01T10:30:00Z" },
  { id: "pay-2", order_id: "44444444-4444-4444-4444-444444444402", method: "cash_on_delivery", status: "pending", amount: 2.65, transaction_id: null, paid_at: null, created_at: "2025-06-18T08:15:00Z" },
  { id: "pay-3", order_id: "44444444-4444-4444-4444-444444444403", method: "cash_on_delivery", status: "pending", amount: 5.8, transaction_id: null, paid_at: null, created_at: "2025-06-19T16:45:00Z" },
];

export function getProductBySlug(slug: string): Product | undefined {
  return getProductBySlugFromList(sampleProducts, slug);
}

export function getCompanyBySlug(slug: string): Company | undefined {
  return sampleCompanies.find((c) => c.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return sampleCategories.find((c) => c.slug === slug);
}

export function filterProducts(filters: ProductFilterOptions): Product[] {
  return filterProductsList(sampleProducts, filters);
}

export function getSearchSuggestions(query: string, limit = 6): Product[] {
  return getSearchSuggestionsFromList(sampleProducts, query, limit);
}

export type { ProductFilterOptions };

export function getSalesReport() {
  const totalRevenue = sampleOrders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = sampleOrders.length;

  const productSales: Record<string, { name: string; quantity: number; revenue: number }> = {};
  sampleOrderItems.forEach((item) => {
    if (!productSales[item.product_id]) {
      productSales[item.product_id] = { name: item.product_name, quantity: 0, revenue: 0 };
    }
    productSales[item.product_id].quantity += item.quantity;
    productSales[item.product_id].revenue += item.total_price;
  });

  const ordersByStatus = sampleOrders.reduce(
    (acc, o) => {
      acc[o.status] = (acc[o.status] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return {
    totalRevenue,
    totalOrders,
    averageOrderValue: totalOrders > 0 ? totalRevenue / totalOrders : 0,
    topProducts: Object.values(productSales).sort((a, b) => b.revenue - a.revenue),
    ordersByStatus,
    revenueByMonth: [
      { month: "Apr 2025", revenue: 45.2, orders: 28 },
      { month: "May 2025", revenue: 62.8, orders: 41 },
      { month: "Jun 2025", revenue: 11.9, orders: 3 },
    ],
  };
}
