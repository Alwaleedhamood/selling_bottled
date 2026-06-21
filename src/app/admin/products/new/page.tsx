"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ProductFormPage } from "@/components/admin/product-form-page";
import { useProductsStore } from "@/store/products-store";
import { ar } from "@/lib/i18n/ar";

export default function NewProductPage() {
  const router = useRouter();
  const addProduct = useProductsStore((s) => s.addProduct);

  return (
    <ProductFormPage
      title={ar.admin.addProduct}
      onSave={(data) => {
        addProduct(data);
        toast.success(ar.admin.productAdded);
        router.push("/admin/products");
      }}
    />
  );
}
