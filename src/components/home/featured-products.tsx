"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { ProductGrid } from "@/components/products/product-grid";
import { Button } from "@/components/ui/button";
import { ar } from "@/lib/i18n/ar";
import type { Product } from "@/lib/types/database";

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-3 flex items-center gap-2 text-amber-500">
              <Star className="h-5 w-5 fill-current" />
              <span className="text-sm font-semibold uppercase tracking-wide">{ar.nav.featured}</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {ar.home.featuredTitle}
            </h2>
            <p className="mt-2 max-w-lg text-slate-500">
              {ar.home.featuredDesc}
            </p>
          </motion.div>
          <Link href="/products?featured=true">
            <Button variant="outline" className="gap-2">
              {ar.common.viewAll}
              <ArrowRight className="rtl-flip h-4 w-4" />
            </Button>
          </Link>
        </div>

        <ProductGrid products={products.slice(0, 8)} />
      </div>
    </section>
  );
}
