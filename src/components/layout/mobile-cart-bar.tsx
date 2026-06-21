"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { ar } from "@/lib/i18n/ar";
import { usePathname } from "next/navigation";

export function MobileCartBar() {
  const pathname = usePathname();
  const itemCount = useCartStore((s) => s.getItemCount());
  const total = useCartStore((s) => s.getTotal());

  const hidden =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/cart") ||
    itemCount === 0;

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 28 }}
          className="fixed inset-x-4 bottom-4 z-50 lg:hidden"
        >
          <Link href="/cart">
            <div className="flex items-center gap-3 rounded-2xl border border-sky-200/80 bg-white/95 p-3 shadow-xl shadow-sky-200/40 backdrop-blur-xl">
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-500 text-white">
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -left-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-bold text-amber-950">
                  {itemCount}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-slate-500">{ar.nav.cart}</p>
                <p className="text-base font-bold text-slate-900">{formatPrice(total)}</p>
              </div>
              <Button size="sm" className="shrink-0 gap-1 rounded-xl px-4">
                {ar.cart.proceedCheckout}
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </div>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
