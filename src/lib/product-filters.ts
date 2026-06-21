import type { Product } from "@/lib/types/database";

export interface ProductFilterOptions {
  search?: string;
  subtypes?: string[];
  bottleSizes?: number[];
  minPrice?: number;
  maxPrice?: number;
  onOfferOnly?: boolean;
  deliveryArea?: string;
  featured?: boolean;
  sort?: string;
}

export function filterProductsList(
  products: Product[],
  filters: ProductFilterOptions
): Product[] {
  let results = products.filter((p) => p.is_active !== false);

  if (filters.search) {
    const q = filters.search.toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
    );
  }

  if (filters.subtypes?.length) {
    results = results.filter(
      (p) => p.product_subtype && filters.subtypes!.includes(p.product_subtype)
    );
  }

  if (filters.bottleSizes?.length) {
    results = results.filter((p) => filters.bottleSizes!.includes(p.bottle_size_ml));
  }

  if (filters.minPrice !== undefined) {
    results = results.filter((p) => p.price >= filters.minPrice!);
  }

  if (filters.maxPrice !== undefined) {
    results = results.filter((p) => p.price <= filters.maxPrice!);
  }

  if (filters.onOfferOnly) {
    results = results.filter((p) => p.is_on_offer);
  }

  if (filters.featured) {
    results = results.filter((p) => p.is_featured);
  }

  if (filters.deliveryArea) {
    results = results.filter((p) => p.delivery_areas.includes(filters.deliveryArea!));
  }

  switch (filters.sort) {
    case "price_asc":
      results.sort((a, b) => a.price - b.price);
      break;
    case "price_desc":
      results.sort((a, b) => b.price - a.price);
      break;
    case "newest":
      results.sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      break;
    default:
      results.sort((a, b) => (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0));
  }

  return results;
}

export function getProductBySlugFromList(
  products: Product[],
  slug: string
): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getSearchSuggestionsFromList(
  products: Product[],
  query: string,
  limit = 6
): Product[] {
  if (!query.trim()) return [];
  return filterProductsList(products, { search: query }).slice(0, limit);
}
