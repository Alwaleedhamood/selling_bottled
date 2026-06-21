"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/cart-store";
import { formatPrice, formatBottleSize } from "@/lib/utils";
import { FREE_DELIVERY_THRESHOLD, getProductSubtypeLabel } from "@/lib/constants";
import { ar } from "@/lib/i18n/ar";

function DeliveryProgress({ subtotal }: { subtotal: number }) {
  const progress = Math.min((subtotal / FREE_DELIVERY_THRESHOLD) * 100, 100);
  const remaining = FREE_DELIVERY_THRESHOLD - subtotal;

  return (
    <div className="mb-6 rounded-2xl border border-sky-100 bg-gradient-to-l from-sky-50 to-cyan-50 p-4">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="flex items-center gap-2 font-medium text-sky-800">
          <Truck className="h-4 w-4" />
          {remaining <= 0 ? "🎉 توصيل مجاني!" : "تقدّم نحو التوصيل المجاني"}
        </span>
        <span className="text-xs text-sky-600">{Math.round(progress)}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-white/80">
        <motion.div
          className="h-full rounded-full bg-gradient-to-l from-sky-500 to-cyan-400"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      {remaining > 0 && (
        <p className="mt-2 text-xs text-sky-700">
          {ar.cart.freeDeliveryHint.replace("{amount}", formatPrice(remaining))}
        </p>
      )}
    </div>
  );
}

export default function CartPage() {
  const { items, updateQuantity, removeItem, getSubtotal, getDeliveryFee, getTotal, getItemCount } =
    useCartStore();

  const subtotal = getSubtotal();
  const deliveryFee = getDeliveryFee();
  const total = getTotal();
  const itemCount = getItemCount();

  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto flex max-w-lg flex-col items-center px-4 py-20 text-center"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
          className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-sky-100 to-cyan-100"
        >
          <ShoppingBag className="h-11 w-11 text-sky-500" />
        </motion.div>
        <h1 className="text-2xl font-bold text-slate-900">{ar.cart.empty}</h1>
        <p className="mt-3 text-slate-500">{ar.cart.emptyDesc}</p>
        <Link href="/products" className="mt-8">
          <Button size="lg" className="gap-2">
            {ar.cart.startShopping}
            <ArrowRight className="rtl-flip h-4 w-4" />
          </Button>
        </Link>
      </motion.div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 pb-28 sm:px-6 sm:pb-8 lg:px-8">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold tracking-tight text-slate-900"
      >
        {ar.cart.title}
        <span className="mr-2 text-lg font-normal text-slate-500">
          ({itemCount} {ar.cart.items})
        </span>
      </motion.h1>

      <DeliveryProgress subtotal={subtotal} />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <AnimatePresence mode="popLayout">
            {items.map(({ product, quantity }) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.3 }}
                className="flex gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:gap-6 sm:p-5"
              >
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-sky-50 sm:h-28 sm:w-28">
                  {product.image_url && (
                    <Image
                      src={product.image_url}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="112px"
                    />
                  )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium text-sky-600">
                        {getProductSubtypeLabel("water", product.product_subtype) || "ماء"}
                      </p>
                      <Link
                        href={`/products/${product.slug}`}
                        className="mt-0.5 line-clamp-2 text-sm font-semibold text-slate-900 hover:text-sky-600 sm:text-base"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-1 text-xs text-slate-500">
                        {formatBottleSize(product.bottle_size_ml)}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="shrink-0 text-slate-400 hover:text-red-500"
                      onClick={() => removeItem(product.id)}
                      aria-label={ar.common.delete}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50/50">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </Button>
                      <motion.span
                        key={quantity}
                        initial={{ scale: 1.3 }}
                        animate={{ scale: 1 }}
                        className="w-8 text-center text-sm font-semibold"
                      >
                        {quantity}
                      </motion.span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                    <span className="text-lg font-bold text-slate-900">
                      {formatPrice(product.price * quantity)}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="sticky top-24 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-200/40"
          >
            <h2 className="text-lg font-semibold text-slate-900">{ar.cart.summary}</h2>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">{ar.cart.subtotal}</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{ar.cart.delivery}</span>
                <span className="font-medium">
                  {deliveryFee === 0 ? (
                    <span className="text-emerald-600">{ar.common.free}</span>
                  ) : (
                    formatPrice(deliveryFee)
                  )}
                </span>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="flex justify-between text-base font-bold">
              <span>{ar.cart.total}</span>
              <span>{formatPrice(total)}</span>
            </div>

            <Link href="/checkout" className="mt-6 block">
              <Button size="lg" className="w-full gap-2 shadow-md shadow-sky-200/50">
                {ar.cart.proceedCheckout}
                <ArrowRight className="rtl-flip h-4 w-4" />
              </Button>
            </Link>

            <Link href="/products" className="mt-3 block">
              <Button variant="ghost" className="w-full">
                {ar.cart.continueShopping}
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
