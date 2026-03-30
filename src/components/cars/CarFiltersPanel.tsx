"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { X, SlidersHorizontal } from "lucide-react";
import type { CarFilters, SortOption } from "@/types";

const BODY_TYPES  = ["SUV","Sedan","Hatchback","Ute","Wagon","Coupe","Van","People Mover"];
const FUEL_TYPES  = ["Petrol","Diesel","Hybrid","Electric","Plug-in Hybrid"];
const TRANSMISSIONS = ["Automatic","Manual"];
const SORT_OPTIONS: { label: string; value: SortOption }[] = [
  { label: "Newest First",         value: "newest" },
  { label: "Price: Low → High",   value: "price_asc" },
  { label: "Price: High → Low",   value: "price_desc" },
  { label: "Year: New → Old",     value: "year_desc" },
  { label: "Lowest Odometer",     value: "odometer_asc" },
];

interface CarFiltersPanelProps {
  makes: string[];
  priceRange: { min: number; max: number };
  currentFilters: CarFilters;
  currentSort: SortOption;
}

export function CarFiltersPanel({ makes, priceRange, currentFilters, currentSort }: CarFiltersPanelProps) {
  const router     = useRouter();
  const pathname   = usePathname();
  const searchParams = useSearchParams();

  const updateParam = useCallback(
    (key: string, value: string | undefined) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      params.delete("page"); // reset to page 1 on filter change
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams]
  );

  const clearAll = () => router.push(pathname);

  const hasActiveFilters = Object.values(currentFilters).some(Boolean);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-6 sticky top-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold text-gray-900">
          <SlidersHorizontal size={16} />
          Filters
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 font-medium"
          >
            <X size={13} /> Clear all
          </button>
        )}
      </div>

      {/* Sort */}
      <div>
        <label className="label">Sort By</label>
        <select
          className="input text-sm"
          value={currentSort}
          onChange={(e) => updateParam("sort", e.target.value)}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* Make */}
      <div>
        <label className="label">Make</label>
        <select
          className="input text-sm"
          value={currentFilters.make ?? ""}
          onChange={(e) => updateParam("make", e.target.value || undefined)}
        >
          <option value="">All Makes</option>
          {makes.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>

      {/* Body Type */}
      <div>
        <label className="label">Body Type</label>
        <div className="flex flex-wrap gap-2">
          {BODY_TYPES.map((bt) => (
            <button
              key={bt}
              onClick={() => updateParam("body_type", currentFilters.body_type === bt ? undefined : bt)}
              className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${
                currentFilters.body_type === bt
                  ? "bg-brand-600 text-white border-brand-600"
                  : "bg-white text-gray-600 border-gray-200 hover:border-brand-300"
              }`}
            >
              {bt}
            </button>
          ))}
        </div>
      </div>

      {/* Fuel Type */}
      <div>
        <label className="label">Fuel Type</label>
        <div className="flex flex-col gap-1.5">
          {FUEL_TYPES.map((ft) => (
            <label key={ft} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={currentFilters.fuel_type === ft}
                onChange={() => updateParam("fuel_type", currentFilters.fuel_type === ft ? undefined : ft)}
                className="w-4 h-4 accent-brand-600 rounded"
              />
              <span className="text-sm text-gray-600 group-hover:text-gray-900">{ft}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Transmission */}
      <div>
        <label className="label">Transmission</label>
        <div className="flex gap-2">
          {TRANSMISSIONS.map((t) => (
            <button
              key={t}
              onClick={() => updateParam("transmission", currentFilters.transmission === t ? undefined : t)}
              className={`flex-1 text-xs py-2 rounded-lg border font-medium transition-colors ${
                currentFilters.transmission === t
                  ? "bg-brand-600 text-white border-brand-600"
                  : "bg-white text-gray-600 border-gray-200 hover:border-brand-300"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className="label">Price Range</label>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            placeholder={`$${priceRange.min.toLocaleString()}`}
            className="input text-sm"
            value={currentFilters.min_price ?? ""}
            onChange={(e) => updateParam("min_price", e.target.value || undefined)}
          />
          <span className="text-gray-400 shrink-0">–</span>
          <input
            type="number"
            placeholder={`$${priceRange.max.toLocaleString()}`}
            className="input text-sm"
            value={currentFilters.max_price ?? ""}
            onChange={(e) => updateParam("max_price", e.target.value || undefined)}
          />
        </div>
      </div>

      {/* Year Range */}
      <div>
        <label className="label">Year</label>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            placeholder="From"
            min={2000}
            max={new Date().getFullYear()}
            className="input text-sm"
            value={currentFilters.min_year ?? ""}
            onChange={(e) => updateParam("min_year", e.target.value || undefined)}
          />
          <span className="text-gray-400 shrink-0">–</span>
          <input
            type="number"
            placeholder="To"
            min={2000}
            max={new Date().getFullYear()}
            className="input text-sm"
            value={currentFilters.max_year ?? ""}
            onChange={(e) => updateParam("max_year", e.target.value || undefined)}
          />
        </div>
      </div>

      {/* Max Odometer */}
      <div>
        <label className="label">Max Odometer (km)</label>
        <input
          type="number"
          placeholder="e.g. 100000"
          className="input text-sm"
          value={currentFilters.max_odometer ?? ""}
          onChange={(e) => updateParam("max_odometer", e.target.value || undefined)}
        />
      </div>
    </div>
  );
}
