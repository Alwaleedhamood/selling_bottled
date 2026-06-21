"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BOTTLE_SIZES, DELIVERY_AREAS, PRICE_RANGE, WATER_SUBTYPES } from "@/lib/constants";
import { ar } from "@/lib/i18n/ar";
import { formatPrice } from "@/lib/utils";

export interface FilterState {
  subtypes: string[];
  bottleSizes: number[];
  minPrice: number;
  maxPrice: number;
  onOfferOnly: boolean;
  deliveryArea: string;
  sort: string;
}

interface ProductFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  resultCount: number;
}

function FilterContent({
  filters,
  onChange,
}: Omit<ProductFiltersProps, "resultCount">) {
  const toggleSubtype = (value: string) => {
    const subtypes = filters.subtypes.includes(value)
      ? filters.subtypes.filter((s) => s !== value)
      : [...filters.subtypes, value];
    onChange({ ...filters, subtypes });
  };

  const toggleSize = (size: number) => {
    const sizes = filters.bottleSizes.includes(size)
      ? filters.bottleSizes.filter((s) => s !== size)
      : [...filters.bottleSizes, size];
    onChange({ ...filters, bottleSizes: sizes });
  };

  const clearFilters = () => {
    onChange({
      subtypes: [],
      bottleSizes: [],
      minPrice: PRICE_RANGE.min,
      maxPrice: PRICE_RANGE.max,
      onOfferOnly: false,
      deliveryArea: "",
      sort: "popular",
    });
  };

  const activeCount =
    filters.subtypes.length +
    filters.bottleSizes.length +
    (filters.onOfferOnly ? 1 : 0) +
    (filters.deliveryArea ? 1 : 0) +
    (filters.minPrice > PRICE_RANGE.min || filters.maxPrice < PRICE_RANGE.max ? 1 : 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">{ar.filters.title}</h3>
        {activeCount > 0 && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="h-8 text-xs text-sky-600">
            {ar.filters.clearAll} ({activeCount})
          </Button>
        )}
      </div>

      <div>
        <Label className="mb-3 block text-xs font-semibold uppercase tracking-wide text-slate-500">
          {ar.filters.sortBy}
        </Label>
        <Select value={filters.sort} onValueChange={(v) => onChange({ ...filters, sort: v })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="popular">{ar.filters.sortPopular}</SelectItem>
            <SelectItem value="price_asc">{ar.filters.sortPriceAsc}</SelectItem>
            <SelectItem value="price_desc">{ar.filters.sortPriceDesc}</SelectItem>
            <SelectItem value="newest">{ar.filters.sortNewest}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator />

      <div>
        <Label className="mb-3 block text-xs font-semibold uppercase tracking-wide text-slate-500">
          {ar.filters.waterType}
        </Label>
        <div className="space-y-2.5">
          {WATER_SUBTYPES.map((type) => (
            <label key={type.value} className="flex cursor-pointer items-center gap-2.5">
              <Checkbox
                checked={filters.subtypes.includes(type.value)}
                onCheckedChange={() => toggleSubtype(type.value)}
              />
              <span className="text-sm text-slate-700">{type.label_ar}</span>
            </label>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <Label className="mb-3 block text-xs font-semibold uppercase tracking-wide text-slate-500">
          {ar.filters.bottleSize}
        </Label>
        <div className="flex flex-wrap gap-2">
          {BOTTLE_SIZES.map((size) => (
            <button
              key={size.value}
              type="button"
              onClick={() => toggleSize(size.value)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                filters.bottleSizes.includes(size.value)
                  ? "border-sky-600 bg-sky-50 text-sky-700"
                  : "border-slate-200 text-slate-600 hover:border-sky-300"
              }`}
            >
              {size.label}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <Label className="mb-3 block text-xs font-semibold uppercase tracking-wide text-slate-500">
          {ar.filters.priceRange}
        </Label>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={PRICE_RANGE.min}
            max={PRICE_RANGE.max}
            step={0.05}
            value={filters.maxPrice}
            onChange={(e) => onChange({ ...filters, maxPrice: parseFloat(e.target.value) })}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-sky-600"
          />
        </div>
        <div className="mt-2 flex justify-between text-xs text-slate-500">
          <span>{formatPrice(filters.minPrice)}</span>
          <span>{formatPrice(filters.maxPrice)}</span>
        </div>
      </div>

      <Separator />

      <div>
        <label className="flex cursor-pointer items-center gap-2.5">
          <Checkbox
            checked={filters.onOfferOnly}
            onCheckedChange={(checked) =>
              onChange({ ...filters, onOfferOnly: checked === true })
            }
          />
          <span className="text-sm font-medium text-slate-700">{ar.filters.onOfferOnly}</span>
        </label>
      </div>

      <Separator />

      <div>
        <Label className="mb-3 block text-xs font-semibold uppercase tracking-wide text-slate-500">
          {ar.filters.deliveryArea}
        </Label>
        <Select
          value={filters.deliveryArea || "all"}
          onValueChange={(v) => onChange({ ...filters, deliveryArea: v === "all" ? "" : v })}
        >
          <SelectTrigger>
            <SelectValue placeholder={ar.filters.allAreas} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{ar.filters.allAreas}</SelectItem>
            {DELIVERY_AREAS.map((area) => (
              <SelectItem key={area.value} value={area.value}>
                {area.label}, {area.governorate}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

export function ProductFilters({ filters, onChange, resultCount }: ProductFiltersProps) {
  const [sheetOpen, setSheetOpen] = useState(false);

  const activeCount =
    filters.subtypes.length +
    filters.bottleSizes.length +
    (filters.onOfferOnly ? 1 : 0) +
    (filters.deliveryArea ? 1 : 0);

  return (
    <>
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-24 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <FilterContent filters={filters} onChange={onChange} />
        </div>
      </aside>

      <div className="mb-4 flex items-center justify-between lg:hidden">
        <p className="text-sm text-slate-500">
          <span className="font-semibold text-slate-900">{resultCount}</span> {ar.products.products}
        </p>
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2 rounded-full">
              <SlidersHorizontal className="h-4 w-4" />
              {ar.filters.title}
              {activeCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-600 text-[10px] font-bold text-white">
                  {activeCount}
                </span>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="px-0 pb-8">
            <SheetHeader>
              <SheetTitle>{ar.filters.filterProducts}</SheetTitle>
            </SheetHeader>
            <div className="overflow-y-auto px-6 pb-4">
              <FilterContent filters={filters} onChange={onChange} />
            </div>
            <div className="border-t border-slate-100 px-6 pt-4">
              <Button className="w-full" onClick={() => setSheetOpen(false)}>
                {ar.filters.showProducts} {resultCount} {ar.products.products}
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}

export function useDefaultFilters(): FilterState {
  return {
    subtypes: [],
    bottleSizes: [],
    minPrice: PRICE_RANGE.min,
    maxPrice: PRICE_RANGE.max,
    onOfferOnly: false,
    deliveryArea: "",
    sort: "popular",
  };
}
