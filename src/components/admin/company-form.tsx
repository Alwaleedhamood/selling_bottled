"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ar } from "@/lib/i18n/ar";
import type { Company } from "@/lib/types/database";
import { slugify } from "@/lib/utils";

interface CompanyFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  company?: Company | null;
  onSave: (company: Partial<Company>) => void;
}

export function CompanyForm({ open, onOpenChange, company, onSave }: CompanyFormProps) {
  const [form, setForm] = useState({
    name: company?.name || "",
    description: company?.description || "",
    logo_url: company?.logo_url || "",
    website: company?.website || "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSave({
      id: company?.id,
      name: form.name,
      slug: slugify(form.name),
      description: form.description,
      logo_url: form.logo_url,
      website: form.website || null,
      is_active: true,
    });
    onOpenChange(false);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>{company ? ar.admin.editCompany : ar.admin.addCompany}</SheetTitle>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <Label>اسم الشركة</Label>
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1.5"
              required
            />
          </div>
          <div>
            <Label>الوصف</Label>
            <Textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label>رابط الشعار</Label>
            <Input
              value={form.logo_url}
              onChange={(e) => setForm({ ...form, logo_url: e.target.value })}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label>الموقع الإلكتروني</Label>
            <Input
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              placeholder="https://"
              className="mt-1.5"
            />
          </div>
          <Button type="submit" className="w-full">
            {company ? ar.admin.saveChanges : ar.admin.addCompany}
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  );
}
