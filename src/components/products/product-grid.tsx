"use client";

import { ProductCard, ProductCardSkeleton } from "@/components/products/product-card";
import { PRODUCT_GRID_CLASS } from "@/lib/constants";
import { ar } from "@/lib/i18n/ar";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/types/database";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
  className?: string;
}

export function ProductGrid({
  products,
  emptyMessage = ar.products.noResultsDesc,
  className,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-sky-200 bg-gradient-to-b from-sky-50/50 to-white px-6 py-20 text-center"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
          className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-sky-100"
        >
          <span className="text-4xl">💧</span>
        </motion.div>
        <h3 className="text-lg font-semibold text-slate-900">{ar.products.noResults}</h3>
        <p className="mt-2 max-w-sm text-sm text-slate-500">{emptyMessage}</p>
        <Link href="/products" className="mt-6">
          <Button>{ar.products.backToProducts}</Button>
        </Link>
      </motion.div>
    );
  }

  return (
    <div className={cn(PRODUCT_GRID_CLASS, className)}>
      {products.map((product, i) => (
        <ProductCard key={product.id} product={product} index={i} />
      ))}
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className={PRODUCT_GRID_CLASS}>
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
