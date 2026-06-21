"use client";

import { WATER_SUBTYPES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { FilterState } from "@/components/products/product-filters";

interface QuickFilterChipsProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

export function QuickFilterChips({ filters, onChange }: QuickFilterChipsProps) {
  function toggleSubtype(value: string) {
    const subtypes = filters.subtypes.includes(value)
      ? filters.subtypes.filter((s) => s !== value)
      : [...filters.subtypes, value];
    onChange({ ...filters, subtypes });
  }

  function toggleOffers() {
    onChange({ ...filters, onOfferOnly: !filters.onOfferOnly });
  }

  return (
    <div className="mb-6 flex flex-wrap gap-2">
      <button
        type="button"
        onClick={toggleOffers}
        className={cn(
          "rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200",
          filters.onOfferOnly
            ? "bg-amber-500 text-white shadow-md shadow-amber-200"
            : "border border-slate-200 bg-white text-slate-600 hover:border-amber-200 hover:bg-amber-50"
        )}
      >
        🔥 العروض
      </button>
      {WATER_SUBTYPES.map((type) => {
        const active = filters.subtypes.includes(type.value);
        return (
          <button
            key={type.value}
            type="button"
            onClick={() => toggleSubtype(type.value)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200",
              active
                ? "bg-sky-600 text-white shadow-md shadow-sky-200"
                : "border border-slate-200 bg-white text-slate-600 hover:border-sky-200 hover:bg-sky-50"
            )}
          >
            {type.label_ar}
          </button>
        );
      })}
    </div>
  );
}
