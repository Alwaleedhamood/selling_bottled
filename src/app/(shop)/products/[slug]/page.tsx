"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingCart,
  Truck,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ProductGrid, ProductGridSkeleton } from "@/components/products/product-grid";
import { useProductsStore, useProductsReady } from "@/store/products-store";
import { useCartStore } from "@/store/cart-store";
import { WILAYAT_AR, getProductSubtypeLabel } from "@/lib/constants";
import { ar } from "@/lib/i18n/ar";
import {
  formatPrice,
  formatBottleSize,
  calculateDiscount,
} from "@/lib/utils";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = use(params);
  const ready = useProductsReady();
  const products = useProductsStore((s) => s.products);
  const product = products.find((p) => p.slug === slug);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);

  if (!ready) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <ProductGridSkeleton count={1} />
      </div>
    );
  }

  if (!product) notFound();

  const currentProduct = product;
  const discount = calculateDiscount(currentProduct.price, currentProduct.compare_at_price);
  const subtypeLabel = getProductSubtypeLabel("water", currentProduct.product_subtype);
  const related = products
    .filter(
      (p) =>
        p.id !== currentProduct.id &&
        (p.product_subtype === currentProduct.product_subtype ||
          p.bottle_size_ml === currentProduct.bottle_size_ml)
    )
    .slice(0, 4);

  function handleAddToCart() {
    addItem(currentProduct, quantity);
    toast.success(`${quantity}× ${currentProduct.name} — ${ar.cart.added}`);
  }

  const deliveryAreasDisplay = currentProduct.delivery_areas
    .slice(0, 5)
    .map((area) => WILAYAT_AR[area] || area)
    .join("، ");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/products"
        className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-sky-600"
      >
        <ArrowLeft className="h-4 w-4" />
        {ar.products.backToProducts}
      </Link>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-sky-50 to-cyan-50">
          {product.image_url && (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          )}
          <div className="absolute left-4 top-4 flex flex-col gap-2">
            {product.is_on_offer && product.offer_label && (
              <Badge variant="warning" className="text-sm">{product.offer_label}</Badge>
            )}
            {discount && <Badge variant="destructive">-{discount}%</Badge>}
          </div>
        </div>

        <div className="flex flex-col">
          <div className="mb-2 flex items-center gap-2">
            {subtypeLabel && <Badge variant="secondary">{subtypeLabel}</Badge>}
            {product.is_featured && (
              <Badge className="gap-1 bg-amber-500">
                <Star className="h-3 w-3 fill-current" />
                {ar.products.top}
              </Badge>
            )}
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {product.name}
          </h1>

          <p className="mt-2 text-lg text-slate-500">
            {formatBottleSize(product.bottle_size_ml)}
          </p>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-4xl font-bold text-slate-900">
              {formatPrice(product.price)}
            </span>
            {product.compare_at_price && (
              <span className="text-xl text-slate-400 line-through">
                {formatPrice(product.compare_at_price)}
              </span>
            )}
          </div>

          <p className="mt-6 leading-relaxed text-slate-600">{product.description}</p>

          <Separator className="my-6" />

          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-3 text-slate-600">
              <Truck className="h-5 w-5 text-sky-500" />
              {ar.home.freeDeliveryBanner}
            </div>
            <div className="flex items-start gap-3 text-slate-600">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-500" />
              <span>
                {ar.products.deliveredTo} {deliveryAreasDisplay}
                {product.delivery_areas.length > 5 &&
                  ` +${product.delivery_areas.length - 5}`}
              </span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <ShieldCheck className="h-5 w-5 text-sky-500" />
              {product.stock > 0
                ? `${product.stock} ${ar.products.inStock}`
                : ar.products.outOfStock}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center rounded-xl border border-slate-200">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-12 text-center font-semibold">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                disabled={quantity >= product.stock}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <Button
              size="lg"
              className="flex-1 gap-2"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              <ShoppingCart className="h-5 w-5" />
              {ar.products.addToCart} — {formatPrice(product.price * quantity)}
            </Button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-8 text-2xl font-bold text-slate-900">
            {ar.products.related}
          </h2>
          <ProductGrid products={related} className="md:grid-cols-2 lg:grid-cols-4" />
        </section>
      )}
    </div>
  );
}
