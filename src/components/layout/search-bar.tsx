"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { getSearchSuggestionsFromList } from "@/lib/product-filters";
import { useProductsStore } from "@/store/products-store";
import { formatPrice, formatBottleSize } from "@/lib/utils";
import { getProductSubtypeLabel } from "@/lib/constants";
import { ar } from "@/lib/i18n/ar";
import type { Product } from "@/lib/types/database";

export function SearchBar() {
  const router = useRouter();
  const products = useProductsStore((s) => s.products);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const updateSuggestions = useCallback((value: string) => {
    if (value.trim().length >= 2) {
      setSuggestions(getSearchSuggestionsFromList(products, value));
      setOpen(true);
    } else {
      setSuggestions([]);
      setOpen(false);
    }
  }, [products]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/products?search=${encodeURIComponent(query.trim())}`);
      setOpen(false);
    }
  }

  function selectProduct(slug: string) {
    router.push(`/products/${slug}`);
    setOpen(false);
    setQuery("");
  }

  return (
    <div ref={wrapperRef} className="relative w-full">
      <form onSubmit={handleSubmit} className="relative">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          type="search"
          placeholder={ar.search.placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            updateSuggestions(e.target.value);
          }}
          onFocus={() => query.trim().length >= 2 && setOpen(true)}
          className="h-10 rounded-full border-slate-200 bg-slate-50 pl-10 pr-4 focus:bg-white"
        />
      </form>

      <AnimatePresence>
        {open && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-xl backdrop-blur-md"
          >
            {suggestions.map((product, i) => (
              <motion.button
                key={product.id}
                type="button"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => selectProduct(product.slug)}
                className="flex w-full items-center gap-3 px-4 py-3 text-right transition-colors hover:bg-sky-50"
              >
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                {product.image_url && (
                  <Image
                    src={product.image_url}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-slate-900">{product.name}</p>
                <p className="text-xs text-slate-500">
                  {getProductSubtypeLabel("water", product.product_subtype) || "ماء"} · {formatBottleSize(product.bottle_size_ml)}
                </p>
              </div>
              <span className="shrink-0 text-sm font-semibold text-sky-600">
                {formatPrice(product.price)}
              </span>
              </motion.button>
            ))}
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full border-t border-slate-100 px-4 py-3 text-center text-sm font-medium text-sky-600 hover:bg-sky-50"
            >
              {ar.search.viewAllResults} &ldquo;{query}&rdquo;
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
