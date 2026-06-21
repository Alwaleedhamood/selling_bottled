"use client";

import { HeroSection } from "@/components/home/hero-section";
import { QuickOrderStrip } from "@/components/home/quick-order-strip";
import { OffersSection } from "@/components/home/offers-section";
import { FeaturedProducts } from "@/components/home/featured-products";
import { FeaturesSection } from "@/components/home/features-section";
import { WaterTypesSection } from "@/components/home/water-types-section";
import { ProductGridSkeleton } from "@/components/products/product-grid";
import { useProductsStore, useProductsReady } from "@/store/products-store";

export function HomePageContent() {
  const ready = useProductsReady();
  const products = useProductsStore((s) => s.products);

  const offerProducts = products.filter((p) => p.is_on_offer);
  const featuredProducts = products.filter((p) => p.is_featured);

  return (
    <>
      <HeroSection />
      <QuickOrderStrip />
      {!ready ? (
        <div className="mx-auto max-w-7xl px-4 py-16">
          <ProductGridSkeleton count={4} />
        </div>
      ) : (
        <>
          <WaterTypesSection />
          <OffersSection products={offerProducts} />
          <FeaturedProducts products={featuredProducts} />
        </>
      )}
      <FeaturesSection />
    </>
  );
}
