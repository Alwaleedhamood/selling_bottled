"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  className?: string;
}

export function ImageUpload({ value, onChange, label = "صورة المنتج", className }: ImageUploadProps) {
  const [urlInput, setUrlInput] = useState(value);

  useEffect(() => {
    setUrlInput(value);
  }, [value]);

  function clearImage() {
    onChange("");
    setUrlInput("");
  }

  return (
    <div className={cn("space-y-3", className)}>
      <Label>{label}</Label>

      {value ? (
        <div className="relative aspect-video overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          <Image
            src={value}
            alt="معاينة"
            fill
            className="object-contain p-2"
            sizes="400px"
            unoptimized
          />
          <Button
            type="button"
            variant="destructive"
            size="icon"
            className="absolute right-2 top-2 h-8 w-8"
            onClick={clearImage}
            aria-label="إزالة الصورة"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div className="flex aspect-video flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 text-slate-400">
          <ImageIcon className="mb-2 h-10 w-10" />
          <p className="text-sm">الصق رابط الصورة أدناه</p>
        </div>
      )}

      <Input
        value={urlInput}
        onChange={(e) => {
          setUrlInput(e.target.value);
          onChange(e.target.value.trim());
        }}
        placeholder="https://example.com/image.jpg"
        type="url"
      />
      <p className="text-xs text-slate-500">رابط الصورة — الصق رابطاً مباشراً لصورة المنتج</p>
    </div>
  );
}
