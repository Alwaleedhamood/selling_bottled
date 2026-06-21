"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Tag } from "lucide-react";
import { ProductGrid } from "@/components/products/product-grid";
import { Button } from "@/components/ui/button";
import { ar } from "@/lib/i18n/ar";
import type { Product } from "@/lib/types/database";

interface OffersSectionProps {
  products: Product[];
}

export function OffersSection({ products }: OffersSectionProps) {
  if (products.length === 0) return null;

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-3 flex items-center gap-2 text-amber-600">
              <Tag className="h-5 w-5" />
              <span className="text-sm font-semibold uppercase tracking-wide">{ar.nav.offers}</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {ar.home.offersTitle}
            </h2>
            <p className="mt-2 max-w-lg text-slate-500">
              {ar.home.offersDesc}
            </p>
          </motion.div>
          <Link href="/products?offers=true">
            <Button variant="outline" className="gap-2">
              {ar.home.allOffers}
              <ArrowRight className="rtl-flip h-4 w-4" />
            </Button>
          </Link>
        </div>

        <ProductGrid products={products.slice(0, 4)} />
      </div>
    </section>
  );
}
