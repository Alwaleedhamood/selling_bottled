"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Banknote, CreditCard, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCartStore } from "@/store/cart-store";
import { OMAN_GOVERNORATES, WILAYAT_AR } from "@/lib/constants";
import { ar } from "@/lib/i18n/ar";
import { formatPrice, generateOrderNumber, cn } from "@/lib/utils";
import type { PaymentMethod } from "@/lib/types/database";

export default function CheckoutPage() {
  const { items, getSubtotal, getDeliveryFee, getTotal, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    governorate: "",
    wilayat: "",
    area: "",
    street: "",
    building: "",
    notes: "",
    paymentMethod: "cash_on_delivery" as PaymentMethod,
  });

  const subtotal = getSubtotal();
  const deliveryFee = getDeliveryFee();
  const total = getTotal();

  const selectedGov = OMAN_GOVERNORATES.find((g) => g.name === form.governorate);

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">{ar.checkout.empty}</h1>
        <p className="mt-3 text-slate-500">{ar.checkout.emptyDesc}</p>
        <Link href="/products" className="mt-6 inline-block">
          <Button>{ar.common.browse}</Button>
        </Link>
      </div>
    );
  }

  if (orderPlaced) {
    const wilayatDisplay = WILAYAT_AR[form.wilayat] || form.wilayat;
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-20 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
          <CheckCircle2 className="h-10 w-10 text-emerald-600" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">{ar.checkout.success}</h1>
        <p className="mt-3 text-slate-500">
          {ar.checkout.successDesc
            .replace("{order}", orderNumber)
            .replace("{area}", form.area)
            .replace("{wilayat}", wilayatDisplay)}
        </p>
        {form.paymentMethod === "cash_on_delivery" && (
          <p className="mt-2 text-sm text-slate-500">
            {ar.checkout.codPrepare.replace("{amount}", formatPrice(total))}
          </p>
        )}
        <Link href="/products" className="mt-8">
          <Button size="lg">{ar.cart.continueShopping}</Button>
        </Link>
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!form.fullName || !form.phone || !form.governorate || !form.wilayat || !form.area) {
      toast.error(ar.checkout.required);
      return;
    }

    setLoading(true);

    await new Promise((r) => setTimeout(r, 1500));

    const num = generateOrderNumber();
    setOrderNumber(num);
    clearCart();
    setOrderPlaced(true);
    setLoading(false);
    toast.success(ar.checkout.success);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/cart"
        className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-sky-600"
      >
        <ArrowLeft className="h-4 w-4" />
        {ar.checkout.backToCart}
      </Link>

      <h1 className="text-3xl font-bold tracking-tight text-slate-900">{ar.checkout.title}</h1>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">{ar.checkout.deliveryDetails}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="fullName">{ar.checkout.fullName} *</Label>
                <Input
                  id="fullName"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="أحمد البلوشي"
                  className="mt-1.5"
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="phone">{ar.checkout.phone} *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+968 9123 4567"
                  className="mt-1.5"
                  required
                />
              </div>
              <div>
                <Label>{ar.checkout.governorate} *</Label>
                <Select
                  value={form.governorate}
                  onValueChange={(v) => setForm({ ...form, governorate: v, wilayat: "" })}
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder={ar.checkout.governorate} />
                  </SelectTrigger>
                  <SelectContent>
                    {OMAN_GOVERNORATES.map((gov) => (
                      <SelectItem key={gov.name} value={gov.name}>
                        {gov.nameAr}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>{ar.checkout.wilayat} *</Label>
                <Select
                  value={form.wilayat}
                  onValueChange={(v) => setForm({ ...form, wilayat: v })}
                  disabled={!selectedGov}
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder={ar.checkout.wilayat} />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedGov?.wilayats.map((w) => (
                      <SelectItem key={w} value={w}>
                        {WILAYAT_AR[w] || w}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="area">{ar.checkout.area} *</Label>
                <Input
                  id="area"
                  value={form.area}
                  onChange={(e) => setForm({ ...form, area: e.target.value })}
                  placeholder="الحيل، الخوير..."
                  className="mt-1.5"
                  required
                />
              </div>
              <div>
                <Label htmlFor="building">{ar.checkout.building}</Label>
                <Input
                  id="building"
                  value={form.building}
                  onChange={(e) => setForm({ ...form, building: e.target.value })}
                  placeholder="فيلا 45، مبنى 12"
                  className="mt-1.5"
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="street">{ar.checkout.street}</Label>
                <Input
                  id="street"
                  value={form.street}
                  onChange={(e) => setForm({ ...form, street: e.target.value })}
                  placeholder="طريق 1234"
                  className="mt-1.5"
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="notes">{ar.checkout.notes}</Label>
                <Textarea
                  id="notes"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="اتصل قبل التوصيل، رمز البوابة، إلخ."
                  className="mt-1.5"
                />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">{ar.checkout.paymentMethod}</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                {
                  value: "cash_on_delivery" as PaymentMethod,
                  label: ar.checkout.cod,
                  desc: ar.checkout.codDesc,
                  icon: Banknote,
                },
                {
                  value: "online" as PaymentMethod,
                  label: ar.checkout.online,
                  desc: ar.checkout.onlineDesc,
                  icon: CreditCard,
                },
              ].map((method) => (
                <button
                  key={method.value}
                  type="button"
                  onClick={() => setForm({ ...form, paymentMethod: method.value })}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border-2 p-4 text-left transition-all",
                    form.paymentMethod === method.value
                      ? "border-sky-600 bg-sky-50"
                      : "border-slate-200 hover:border-sky-300"
                  )}
                >
                  <method.icon
                    className={cn(
                      "mt-0.5 h-5 w-5",
                      form.paymentMethod === method.value ? "text-sky-600" : "text-slate-400"
                    )}
                  />
                  <div>
                    <p className="font-semibold text-slate-900">{method.label}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{method.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>

        <div>
          <div className="sticky top-24 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">{ar.cart.summary}</h2>

            <div className="mt-4 max-h-48 space-y-3 overflow-y-auto">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex justify-between text-sm">
                  <span className="line-clamp-1 text-slate-600">
                    {quantity}× {product.name}
                  </span>
                  <span className="shrink-0 font-medium">
                    {formatPrice(product.price * quantity)}
                  </span>
                </div>
              ))}
            </div>

            <Separator className="my-4" />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">{ar.cart.subtotal}</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{ar.cart.delivery}</span>
                <span>{deliveryFee === 0 ? ar.common.free : formatPrice(deliveryFee)}</span>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="flex justify-between text-lg font-bold">
              <span>{ar.cart.total}</span>
              <span>{formatPrice(total)}</span>
            </div>

            <Button type="submit" size="lg" className="mt-6 w-full" disabled={loading}>
              {loading
                ? ar.checkout.placing
                : `${ar.checkout.placeOrder} — ${formatPrice(total)}`}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
