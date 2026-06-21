"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingCart, Star, Plus, Check, Eye } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import { getProductSubtypeLabel } from "@/lib/constants";
import { ar } from "@/lib/i18n/ar";
import {
  formatPrice,
  formatBottleSize,
  calculateDiscount,
  cn,
} from "@/lib/utils";
import type { Product } from "@/lib/types/database";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  className?: string;
  index?: number;
}

export function ProductCard({ product, className, index = 0 }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [justAdded, setJustAdded] = useState(false);
  const discount = calculateDiscount(product.price, product.compare_at_price);
  const subtypeLabel = getProductSubtypeLabel(
    product.category?.slug,
    product.product_subtype
  );

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    setJustAdded(true);
    toast.success(`${product.name} — ${ar.cart.added}`, {
      action: {
        label: ar.nav.cart,
        onClick: () => (window.location.href = "/cart"),
      },
    });
    setTimeout(() => setJustAdded(false), 1500);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className={cn("group h-full", className)}
    >
      <Link href={`/products/${product.slug}`} className="block h-full">
        <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-shadow duration-300 group-hover:border-sky-200 group-hover:shadow-xl group-hover:shadow-sky-100/50">
          {/* Image */}
          <div className="relative aspect-[5/6] shrink-0 overflow-hidden bg-gradient-to-b from-sky-50/80 to-slate-50">
            {product.image_url ? (
              <Image
                src={product.image_url}
                alt={product.name}
                fill
                className="object-contain p-3 transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-slate-300">
                <ShoppingCart className="h-10 w-10 opacity-40" />
              </div>
            )}

            {/* Hover overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-sky-900/0 opacity-0 transition-all duration-300 group-hover:bg-sky-900/10 group-hover:opacity-100">
              <span className="flex translate-y-2 items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-sky-700 shadow-lg transition-transform duration-300 group-hover:translate-y-0">
                <Eye className="h-3.5 w-3.5" />
                عرض التفاصيل
              </span>
            </div>

            {(product.is_on_offer || discount || product.is_featured) && (
              <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-1 p-2.5">
                <div className="flex flex-wrap gap-1">
                  {product.is_on_offer && product.offer_label && (
                    <Badge variant="warning" className="text-[10px] shadow-sm">
                      {product.offer_label}
                    </Badge>
                  )}
                  {discount && (
                    <Badge variant="destructive" className="text-[10px] shadow-sm">
                      -{discount}%
                    </Badge>
                  )}
                </div>
                {product.is_featured && (
                  <Badge className="shrink-0 gap-0.5 bg-amber-500 text-[10px] shadow-sm">
                    <Star className="h-2.5 w-2.5 fill-current" />
                    {ar.products.top}
                  </Badge>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-1 flex-col p-3.5 sm:p-4">
            <div className="mb-2 flex flex-wrap items-center gap-1.5">
              {subtypeLabel && (
                <span className="rounded-md bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-sky-700">
                  {subtypeLabel}
                </span>
              )}
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">
                {formatBottleSize(product.bottle_size_ml)}
              </span>
            </div>

            <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug text-slate-900 transition-colors group-hover:text-sky-700">
              {product.name}
            </h3>

            <div className="mt-auto border-t border-slate-100 pt-3">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-base font-bold text-slate-900 sm:text-lg">
                    {formatPrice(product.price)}
                  </p>
                  {product.compare_at_price && (
                    <p className="text-xs text-slate-400 line-through">
                      {formatPrice(product.compare_at_price)}
                    </p>
                  )}
                </div>
                <motion.div whileTap={{ scale: 0.88 }}>
                  <Button
                    size="sm"
                    onClick={handleAddToCart}
                    className={cn(
                      "h-9 shrink-0 rounded-xl px-3 shadow-sm transition-all",
                      justAdded && "bg-emerald-600 hover:bg-emerald-600"
                    )}
                    aria-label={`${ar.products.addToCart}: ${product.name}`}
                  >
                    {justAdded ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
      <div className="aspect-[5/6] animate-shimmer" />
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex gap-1.5">
          <div className="h-5 w-12 animate-shimmer rounded-md" />
          <div className="h-5 w-10 animate-shimmer rounded-md" />
        </div>
        <div className="mt-2 h-4 w-full animate-shimmer rounded" />
        <div className="mt-1 h-4 w-3/4 animate-shimmer rounded" />
        <div className="mt-auto flex justify-between border-t border-slate-100 pt-3">
          <div className="h-6 w-14 animate-shimmer rounded" />
          <div className="h-9 w-9 animate-shimmer rounded-xl" />
        </div>
      </div>
    </div>
  );
}
