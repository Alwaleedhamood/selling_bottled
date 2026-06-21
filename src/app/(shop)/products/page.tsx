"use client";

import { useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ProductGrid, ProductGridSkeleton } from "@/components/products/product-grid";
import {
  ProductFilters,
  useDefaultFilters,
  type FilterState,
} from "@/components/products/product-filters";
import { filterProductsList } from "@/lib/product-filters";
import { useProductsStore, useProductsReady } from "@/store/products-store";
import { PRICE_RANGE, WATER_SUBTYPES } from "@/lib/constants";
import { QuickFilterChips } from "@/components/products/quick-filter-chips";
import { ar } from "@/lib/i18n/ar";

function ProductsContent() {
  const searchParams = useSearchParams();
  const defaultFilters = useDefaultFilters();
  const typeFromUrl = searchParams.get("type");

  const initialFilters: FilterState = {
    ...defaultFilters,
    onOfferOnly: searchParams.get("offers") === "true",
    deliveryArea: searchParams.get("area") || "",
    subtypes: typeFromUrl && WATER_SUBTYPES.some((t) => t.value === typeFromUrl) ? [typeFromUrl] : [],
    sort: searchParams.get("sort") || "popular",
  };

  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const search = searchParams.get("search") || "";
  const featured = searchParams.get("featured") === "true";

  const ready = useProductsReady();
  const allProducts = useProductsStore((s) => s.products);

  const products = useMemo(() => {
    if (!ready) return [];
    return filterProductsList(allProducts, {
      search: search || undefined,
      subtypes: filters.subtypes.length > 0 ? filters.subtypes : undefined,
      bottleSizes: filters.bottleSizes.length > 0 ? filters.bottleSizes : undefined,
      minPrice: filters.minPrice > PRICE_RANGE.min ? filters.minPrice : undefined,
      maxPrice: filters.maxPrice < PRICE_RANGE.max ? filters.maxPrice : undefined,
      onOfferOnly: filters.onOfferOnly || undefined,
      deliveryArea: filters.deliveryArea || undefined,
      featured: featured || undefined,
      sort: filters.sort,
    });
  }, [filters, search, featured, ready, allProducts]);

  const typeLabel = typeFromUrl
    ? WATER_SUBTYPES.find((t) => t.value === typeFromUrl)?.label_ar
    : undefined;

  const pageTitle = featured
    ? ar.products.featured
    : filters.onOfferOnly
      ? ar.products.offers
      : search
        ? `${ar.products.resultsFor} "${search}"`
        : typeLabel || ar.products.all;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">{pageTitle}</h1>
        <p className="mt-2 text-slate-500">{ar.products.browseDesc}</p>
        {ready && (
          <QuickFilterChips filters={filters} onChange={setFilters} />
        )}
      </div>

      <div className="flex gap-8">
        <ProductFilters filters={filters} onChange={setFilters} resultCount={products.length} />

        <div className="min-w-0 flex-1">
          <p className="mb-4 hidden text-sm text-slate-500 lg:block">
            {ar.products.showing}{" "}
            <span className="font-semibold text-slate-900">{products.length}</span>{" "}
            {products.length === 1 ? ar.products.product : ar.products.products}
          </p>
          {!ready ? (
            <ProductGridSkeleton count={6} />
          ) : products.length === 0 ? (
            <p className="py-12 text-center text-slate-500">{ar.products.noResults}</p>
          ) : (
            <ProductGrid products={products} />
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 h-10 w-48 animate-pulse rounded-lg bg-slate-200" />
        <ProductGridSkeleton count={6} />
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
