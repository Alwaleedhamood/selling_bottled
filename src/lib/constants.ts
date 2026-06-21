export const SITE_NAME = "AquaOman";
export const SITE_TAGLINE = "ماء نقي، يُوصَل في كل أنحاء عُمان";
export const SITE_DESCRIPTION =
  "متجر AquaOman للمياه المعبأة في عُمان. ماء حال ومعدني وغازي وجالون — توصيل لباب بيتك في مسقط وصلالة وصحار.";

export const CURRENCY = "OMR";
export const CURRENCY_SYMBOL = "ر.ع.";
export const CURRENCY_CODE = "OMR";

export const DELIVERY_FEE = 0.5;
export const FREE_DELIVERY_THRESHOLD = 5.0;

/** Single company & water category — fixed IDs for forms and seed data */
export const DEFAULT_COMPANY_ID = "22222222-2222-2222-2222-222222222201";
export const DEFAULT_CATEGORY_ID = "11111111-1111-1111-1111-111111111101";

export const OMAN_GOVERNORATES = [
  { name: "Muscat", nameAr: "مسقط", wilayats: ["Muscat", "Muttrah", "Seeb", "Bausher", "Al Amerat", "Quriyat"] },
  { name: "Dhofar", nameAr: "ظفار", wilayats: ["Salalah", "Taqah", "Mirbat", "Thumrait", "Rakhyut", "Sadah"] },
  { name: "Al Batinah North", nameAr: "شمال الباطنة", wilayats: ["Sohar", "Shinas", "Liwa", "Saham", "Al Khaburah", "As Suwayq"] },
  { name: "Al Batinah South", nameAr: "جنوب الباطنة", wilayats: ["Rustaq", "Nakhal", "Wadi Al Maawil", "Awabi", "Barka", "Al Musannah"] },
  { name: "Ad Dakhiliyah", nameAr: "الداخلية", wilayats: ["Nizwa", "Bahla", "Adam", "Manah", "Izki", "Samail", "Bid Bid"] },
  { name: "Ash Sharqiyah North", nameAr: "شمال الشرقية", wilayats: ["Ibra", "Al Mudhaibi", "Bidiya", "Al Qabil", "Wadi Bani Khalid"] },
  { name: "Ash Sharqiyah South", nameAr: "جنوب الشرقية", wilayats: ["Sur", "Al Kamil Wal Wafi", "Jalan Bani Bu Ali", "Jalan Bani Bu Hassan"] },
  { name: "Ad Dhahirah", nameAr: "الظاهرة", wilayats: ["Ibri", "Yanqul", "Dhank"] },
  { name: "Al Wusta", nameAr: "الوسطى", wilayats: ["Haima", "Duqm", "Mahout", "Al Jazer"] },
  { name: "Musandam", nameAr: "مسندم", wilayats: ["Khasab", "Bukha", "Dibba", "Madha"] },
  { name: "Al Buraimi", nameAr: "البريمي", wilayats: ["Al Buraimi", "Mahdah", "As Sunaynah"] },
] as const;

/** Arabic wilayat names for display */
export const WILAYAT_AR: Record<string, string> = {
  Muscat: "مسقط", Muttrah: "مطرح", Seeb: "السيب", Bausher: "بوشر", "Al Amerat": "العامرات", Quriyat: "قريات",
  Salalah: "صلالة", Taqah: "طاقة", Mirbat: "مرباط", Thumrait: "ثمريت",
  Sohar: "صحار", Shinas: "شناص", Liwa: "لوى", Saham: "صحم",
  Nizwa: "نزwa", Sur: "صur", Ibra: "إبراء", Barka: "بركاء", Rustaq: "Rustaq",
};

export const DELIVERY_AREAS = OMAN_GOVERNORATES.flatMap((gov) =>
  gov.wilayats.map((wilayat) => ({
    label: WILAYAT_AR[wilayat] || wilayat,
    governorate: gov.nameAr,
    value: wilayat,
  }))
);

export const BOTTLE_SIZES = [
  { value: 330, label: "330 مل" },
  { value: 500, label: "500 مل" },
  { value: 1000, label: "1 لتر" },
  { value: 1500, label: "1.5 لتر" },
  { value: 5000, label: "5 لتر" },
  { value: 10000, label: "10 لتر" },
  { value: 19000, label: "19 لتر (جالون)" },
] as const;

export const PRICE_RANGE = { min: 0, max: 2.0 };

export const NAV_LINKS = [
  { href: "/products", label: "المتجر" },
  { href: "/products?offers=true", label: "العروض" },
  { href: "/products?featured=true", label: "المميز" },
] as const;

export const ADMIN_NAV = [
  { href: "/admin", label: "لوحة المعلومات", icon: "LayoutDashboard" },
  { href: "/admin/products", label: "المنتجات", icon: "Package" },
  { href: "/admin/orders", label: "الطلبات", icon: "ShoppingBag" },
  { href: "/admin/reports", label: "التقارير", icon: "BarChart3" },
] as const;

/** Water category only */
export const MAIN_CATEGORIES = [
  {
    id: DEFAULT_CATEGORY_ID,
    slug: "water",
    name: "ماء",
    name_ar: "ماء",
    description: "ماء حال ومعدني وجالون",
    icon: "Droplets",
  },
] as const;

/** Water product types */
export const WATER_SUBTYPES = [
  { value: "still", label: "Still Water", label_ar: "ماء حال" },
  { value: "mineral", label: "Mineral Water", label_ar: "ماء معدني" },
  { value: "sparkling", label: "Sparkling Water", label_ar: "ماء غازي" },
  { value: "gallon", label: "Gallon / Dispenser", label_ar: "جالون" },
] as const;

export const PRODUCT_SUBTYPES: Record<string, { value: string; label: string; label_ar: string }[]> = {
  water: [...WATER_SUBTYPES],
};

export function getSubtypesForCategory(categorySlug: string) {
  return PRODUCT_SUBTYPES[categorySlug] || [];
}

export function getCategorySlugById(categoryId: string): string | undefined {
  return MAIN_CATEGORIES.find((c) => c.id === categoryId)?.slug;
}

export function getProductSubtypeLabel(
  categorySlug: string | undefined,
  subtype: string | null | undefined
): string | null {
  if (!categorySlug || !subtype) return null;
  return PRODUCT_SUBTYPES[categorySlug]?.find((s) => s.value === subtype)?.label_ar ?? null;
}

/** Shared product grid layout — use everywhere for consistent cards */
export const PRODUCT_GRID_CLASS =
  "grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:gap-5";

export const HERO_STATS = [
  { value: "8+", label: "منتج ماء" },
  { value: "4", label: "أنواع ماء" },
  { value: "11", label: "محافظة" },
  { value: "24", label: "ساعة توصيل" },
] as const;

export const FEATURES = [
  {
    title: "توصيل سريع",
    description: "توصيل في نفس اليوم لمسقط. اليوم التالي لباقي المحافظات.",
    icon: "Truck",
  },
  {
    title: "100% أصلي",
    description: "مياه AquaOman معبأة ومغلقة. مضمونة طازجة ونقية.",
    icon: "ShieldCheck",
  },
  {
    title: "أفضل الأسعار",
    description: "أسعار مباشرة من المصنع. عروض حصرية وباقات توفير.",
    icon: "Tag",
  },
  {
    title: "دفع سهل",
    description: "الدفع نقداً عند الاستلام أو أونلاين بالبطاقة.",
    icon: "CreditCard",
  },
] as const;
