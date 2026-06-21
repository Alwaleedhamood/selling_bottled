"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useProductsStore } from "@/store/products-store";
import { formatPrice, formatBottleSize } from "@/lib/utils";
import { getProductSubtypeLabel } from "@/lib/constants";
import { ar } from "@/lib/i18n/ar";

export default function AdminProductsPage() {
  const { products, deleteProduct } = useProductsStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  function handleDelete(id: string) {
    if (confirm("هل أنت متأكد من حذف هذا المنتج؟")) {
      deleteProduct(id);
      toast.success(ar.admin.productDeleted);
    }
  }

  if (!mounted) {
    return (
      <div className="p-6 lg:p-8">
        <div className="h-10 w-48 animate-pulse rounded-lg bg-slate-200" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{ar.admin.products}</h1>
          <p className="mt-1 text-sm text-slate-500">
            {products.length} {ar.admin.listed}
          </p>
        </div>
        <Link href="/admin/products/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            {ar.admin.addProduct}
          </Button>
        </Link>
      </div>

      {/* Mobile cards */}
      <div className="space-y-3 lg:hidden">
        {products.map((product) => (
          <div
            key={product.id}
            className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm"
          >
            <div className="flex gap-3">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-sky-50">
                {product.image_url && (
                  <Image src={product.image_url} alt="" fill className="object-cover" sizes="64px" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-slate-900 line-clamp-2">{product.name}</p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {getProductSubtypeLabel("water", product.product_subtype) || "ماء"}
                </p>
                <p className="mt-1 text-sm font-bold text-sky-600">{formatPrice(product.price)}</p>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <Link href={`/admin/products/${product.id}/edit`} className="flex-1">
                <Button variant="outline" size="sm" className="w-full gap-1">
                  <Pencil className="h-3.5 w-3.5" />
                  {ar.common.edit}
                </Button>
              </Link>
              <Button
                variant="outline"
                size="sm"
                className="text-red-500"
                onClick={() => handleDelete(product.id)}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm lg:block">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="px-4 py-3 text-right font-semibold text-slate-600">{ar.admin.products}</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-600">نوع الماء</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-600">{ar.admin.size}</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-600">{ar.admin.price}</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-600">{ar.admin.stock}</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-600">{ar.admin.status}</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-600">{ar.admin.actions}</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-sky-50">
                        {product.image_url && (
                          <Image src={product.image_url} alt="" fill className="object-cover" sizes="40px" />
                        )}
                      </div>
                      <span className="font-medium text-slate-900">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="outline">
                      {getProductSubtypeLabel("water", product.product_subtype) || "ماء"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{formatBottleSize(product.bottle_size_ml)}</td>
                  <td className="px-4 py-3 font-medium">{formatPrice(product.price)}</td>
                  <td className="px-4 py-3 text-slate-600">{product.stock}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      {product.is_featured && <Badge variant="warning">{ar.admin.featured}</Badge>}
                      {product.is_on_offer && <Badge variant="destructive">{ar.admin.offer}</Badge>}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Link href={`/admin/products/${product.id}/edit`}>
                        <Button variant="ghost" size="icon" aria-label={ar.common.edit}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-red-500 hover:text-red-600"
                        onClick={() => handleDelete(product.id)}
                        aria-label={ar.common.delete}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
