"use client";

import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  sampleProducts,
  sampleCompanies,
  sampleCategories,
} from "@/lib/data/sample-data";
import { DEFAULT_CATEGORY_ID, DEFAULT_COMPANY_ID } from "@/lib/constants";
import type { Product } from "@/lib/types/database";

interface ProductsStore {
  products: Product[];
  setProducts: (products: Product[]) => void;
  getProduct: (id: string) => Product | undefined;
  getProductBySlug: (slug: string) => Product | undefined;
  addProduct: (data: Partial<Product>) => Product;
  updateProduct: (id: string, data: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
}

export const useProductsStore = create<ProductsStore>()(
  persist(
    (set, get) => ({
      products: sampleProducts,

      setProducts: (products) => set({ products }),

      getProduct: (id) => get().products.find((p) => p.id === id),

      getProductBySlug: (slug) => get().products.find((p) => p.slug === slug),

      addProduct: (data) => {
        const companyId = data.company_id || DEFAULT_COMPANY_ID;
        const categoryId = data.category_id || DEFAULT_CATEGORY_ID;
        const newProduct: Product = {
          ...(data as Product),
          company_id: companyId,
          category_id: categoryId,
          id: crypto.randomUUID(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          company: sampleCompanies.find((c) => c.id === companyId),
          category: sampleCategories.find((c) => c.id === categoryId),
        };
        set((state) => ({ products: [newProduct, ...state.products] }));
        return newProduct;
      },

      updateProduct: (id, data) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id
              ? {
                  ...p,
                  ...data,
                  updated_at: new Date().toISOString(),
                  company:
                    sampleCompanies.find((c) => c.id === data.company_id) || p.company,
                  category:
                    sampleCategories.find((c) => c.id === data.category_id) || p.category,
                }
              : p
          ),
        }));
      },

      deleteProduct: (id) => {
        set((state) => ({ products: state.products.filter((p) => p.id !== id) }));
      },
    }),
    {
      name: "aquaoman-admin-products",
      partialize: (state) => ({ products: state.products }),
    }
  )
);

/** Wait for zustand persist hydration before reading store on the shop */
export function useProductsReady() {
  const [ready, setReady] = useState(
    () => useProductsStore.persist.hasHydrated()
  );

  useEffect(() => {
    const unsub = useProductsStore.persist.onFinishHydration(() => setReady(true));
    setReady(useProductsStore.persist.hasHydrated());
    return unsub;
  }, []);

  return ready;
}

/** @deprecated use useProductsStore */
export const useAdminProductsStore = useProductsStore;
