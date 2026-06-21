"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ProductFormPage } from "@/components/admin/product-form-page";
import { useProductsStore } from "@/store/products-store";
import { ar } from "@/lib/i18n/ar";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default function EditProductPage({ params }: EditProductPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const product = useProductsStore((s) => s.getProduct(id));
  const updateProduct = useProductsStore((s) => s.updateProduct);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-center">
        <p className="text-lg font-semibold text-slate-900">المنتج غير موجود</p>
        <Link href="/admin/products" className="mt-4">
          <Button>{ar.common.back}</Button>
        </Link>
      </div>
    );
  }

  return (
    <ProductFormPage
      product={product}
      title={ar.admin.editProduct}
      onSave={(data) => {
        updateProduct(id, data);
        toast.success(ar.admin.productUpdated);
        router.push("/admin/products");
      }}
    />
  );
}
