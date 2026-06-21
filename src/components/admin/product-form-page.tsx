"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ImageUpload } from "@/components/admin/image-upload";
import {
  BOTTLE_SIZES,
  DELIVERY_AREAS,
  DEFAULT_CATEGORY_ID,
  DEFAULT_COMPANY_ID,
  WATER_SUBTYPES,
} from "@/lib/constants";
import { ar } from "@/lib/i18n/ar";
import { slugify } from "@/lib/utils";
import type { Product } from "@/lib/types/database";

const MUSCAT_AREAS = ["Muscat", "Muttrah", "Seeb", "Bausher", "Al Amerat", "Quriyat"];
const SALALAH_AREAS = ["Salalah", "Taqah", "Mirbat", "Thumrait"];
const SOHAR_AREAS = ["Sohar", "Shinas", "Liwa", "Saham"];

const defaultForm = {
  name: "",
  company_id: DEFAULT_COMPANY_ID,
  category_id: DEFAULT_CATEGORY_ID,
  product_subtype: "",
  description: "",
  image_url: "",
  bottle_size_ml: 500,
  price: "",
  compare_at_price: "",
  stock: "100",
  is_featured: false,
  is_on_offer: false,
  offer_label: "",
  delivery_areas: [] as string[],
};

interface ProductFormFieldsProps {
  product?: Product | null;
  onSave: (data: Partial<Product>) => void;
  onCancel: () => void;
}

export function ProductFormFields({ product, onSave, onCancel }: ProductFormFieldsProps) {
  const [form, setForm] = useState(defaultForm);
  const [areaSearch, setAreaSearch] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm({
      name: product?.name || "",
      company_id: product?.company_id || DEFAULT_COMPANY_ID,
      category_id: product?.category_id || DEFAULT_CATEGORY_ID,
      product_subtype: product?.product_subtype || "",
      description: product?.description || "",
      image_url: product?.image_url || "",
      bottle_size_ml: product?.bottle_size_ml || 500,
      price: product?.price?.toString() || "",
      compare_at_price: product?.compare_at_price?.toString() || "",
      stock: product?.stock?.toString() || "100",
      is_featured: product?.is_featured || false,
      is_on_offer: product?.is_on_offer || false,
      offer_label: product?.offer_label || "",
      delivery_areas: product?.delivery_areas || [],
    });
  }, [product]);

  const filteredAreas = useMemo(() => {
    if (!areaSearch.trim()) return DELIVERY_AREAS;
    const q = areaSearch.trim().toLowerCase();
    return DELIVERY_AREAS.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.governorate.toLowerCase().includes(q) ||
        a.value.toLowerCase().includes(q)
    );
  }, [areaSearch]);

  function toggleArea(area: string) {
    setForm((prev) => ({
      ...prev,
      delivery_areas: prev.delivery_areas.includes(area)
        ? prev.delivery_areas.filter((a) => a !== area)
        : [...prev.delivery_areas, area],
    }));
  }

  function setAreaPreset(areas: string[]) {
    setForm((prev) => ({
      ...prev,
      delivery_areas: [...new Set([...prev.delivery_areas, ...areas])],
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.price) {
      toast.error("يرجى إدخال السعر");
      return;
    }

    setSaving(true);
    onSave({
      id: product?.id,
      name: form.name,
      slug: slugify(form.name),
      company_id: form.company_id,
      category_id: form.category_id,
      product_subtype: form.product_subtype || null,
      description: form.description,
      image_url: form.image_url || null,
      bottle_size_ml: form.bottle_size_ml,
      price: parseFloat(form.price),
      compare_at_price: form.compare_at_price ? parseFloat(form.compare_at_price) : null,
      stock: parseInt(form.stock),
      is_featured: form.is_featured,
      is_on_offer: form.is_on_offer,
      offer_label: form.offer_label || null,
      delivery_areas: form.delivery_areas.length > 0 ? form.delivery_areas : ["Muscat"],
      is_active: true,
    } as Partial<Product>);
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} className="pb-24">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Basic info */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-base">معلومات أساسية</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>اسم المنتج *</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="مثال: AquaOman ماء حال 1.5 لتر"
                  className="mt-1.5"
                  required
                />
              </div>

              <div>
                <Label>نوع الماء</Label>
                <Select
                  value={form.product_subtype}
                  onValueChange={(v) => setForm({ ...form, product_subtype: v })}
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="اختر النوع" />
                  </SelectTrigger>
                  <SelectContent>
                    {WATER_SUBTYPES.map((s) => (
                      <SelectItem key={s.value} value={s.value}>
                        {s.label_ar}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>الوصف</Label>
                <Textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="mt-1.5"
                  rows={3}
                  placeholder="وصف مختصر للمنتج..."
                />
              </div>
            </CardContent>
          </Card>

          {/* Price & stock */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-base">السعر والمخزون</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label>{ar.admin.size}</Label>
                  <Select
                    value={form.bottle_size_ml.toString()}
                    onValueChange={(v) =>
                      setForm({ ...form, bottle_size_ml: parseInt(v) })
                    }
                  >
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {BOTTLE_SIZES.map((s) => (
                        <SelectItem key={s.value} value={s.value.toString()}>
                          {s.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>{ar.admin.stock}</Label>
                  <Input
                    type="number"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    className="mt-1.5"
                    min={0}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label>{ar.admin.price} ({ar.common.omr}) *</Label>
                  <Input
                    type="number"
                    step="0.001"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="mt-1.5"
                    placeholder="0.450"
                    required
                  />
                </div>
                <div>
                  <Label>السعر قبل الخصم (اختياري)</Label>
                  <Input
                    type="number"
                    step="0.001"
                    value={form.compare_at_price}
                    onChange={(e) =>
                      setForm({ ...form, compare_at_price: e.target.value })
                    }
                    className="mt-1.5"
                    placeholder="0.550"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Delivery */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-base">{ar.filters.deliveryArea}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setAreaPreset(MUSCAT_AREAS)}
                >
                  + مسقط
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setAreaPreset(SALALAH_AREAS)}
                >
                  + صلالة
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setAreaPreset(SOHAR_AREAS)}
                >
                  + صحار
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      delivery_areas: DELIVERY_AREAS.map((a) => a.value),
                    }))
                  }
                >
                  تحديد الكل
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setForm((prev) => ({ ...prev, delivery_areas: [] }))}
                >
                  مسح الكل
                </Button>
              </div>

              <Input
                value={areaSearch}
                onChange={(e) => setAreaSearch(e.target.value)}
                placeholder="ابحث عن منطقة..."
              />

              <div className="flex max-h-48 flex-wrap gap-2 overflow-y-auto rounded-xl border border-slate-200 p-3">
                {filteredAreas.map((area) => {
                  const selected = form.delivery_areas.includes(area.value);
                  return (
                    <button
                      key={area.value}
                      type="button"
                      onClick={() => toggleArea(area.value)}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                        selected
                          ? "bg-sky-600 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {selected && <Check className="h-3 w-3" />}
                      {area.label}
                    </button>
                  );
                })}
              </div>

              {form.delivery_areas.length > 0 && (
                <p className="text-xs text-slate-500">
                  {form.delivery_areas.length} منطقة محددة
                </p>
              )}
            </CardContent>
          </Card>

          {/* Offers */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-base">العروض والتمييز</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-6">
                <label className="flex cursor-pointer items-center gap-2.5">
                  <Checkbox
                    checked={form.is_featured}
                    onCheckedChange={(c) =>
                      setForm({ ...form, is_featured: c === true })
                    }
                  />
                  <span className="text-sm">{ar.admin.featured}</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2.5">
                  <Checkbox
                    checked={form.is_on_offer}
                    onCheckedChange={(c) =>
                      setForm({ ...form, is_on_offer: c === true })
                    }
                  />
                  <span className="text-sm">{ar.admin.offer}</span>
                </label>
              </div>

              {form.is_on_offer && (
                <div>
                  <Label>تسمية العرض</Label>
                  <Input
                    value={form.offer_label}
                    onChange={(e) => setForm({ ...form, offer_label: e.target.value })}
                    placeholder="وفر 20%"
                    className="mt-1.5"
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar — image */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-base">صورة المنتج</CardTitle>
              </CardHeader>
              <CardContent>
                <ImageUpload
                  value={form.image_url}
                  onChange={(url) => setForm({ ...form, image_url: url })}
                  label=""
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Sticky footer */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-sm lg:pr-64">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            {ar.common.cancel}
          </Button>
          <Button type="submit" disabled={saving} className="min-w-32 gap-2">
            {saving ? "جاري الحفظ..." : product ? ar.admin.saveChanges : ar.admin.addProduct}
          </Button>
        </div>
      </div>
    </form>
  );
}

interface ProductFormPageProps {
  product?: Product | null;
  title: string;
  backHref?: string;
  onSave: (data: Partial<Product>) => void;
}

export function ProductFormPage({
  product,
  title,
  backHref = "/admin/products",
  onSave,
}: ProductFormPageProps) {
  const router = useRouter();

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6">
        <Link
          href={backHref}
          className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-sky-600"
        >
          <ArrowRight className="h-4 w-4 rtl-flip" />
          {ar.common.back} — {ar.admin.products}
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        {product && (
          <p className="mt-1 text-sm text-slate-500">{product.name}</p>
        )}
      </div>

      <ProductFormFields
        product={product}
        onSave={onSave}
        onCancel={() => router.push(backHref)}
      />
    </div>
  );
}
