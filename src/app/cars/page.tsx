import { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CarGrid } from "@/components/cars/CarGrid";
import { CarFiltersPanel } from "@/components/cars/CarFiltersPanel";
import { CarGridSkeleton } from "@/components/cars/CarGridSkeleton";
import { getCars, getDistinctMakes, getPriceRange } from "@/lib/queries/cars";
import type { CarFilters, SortOption } from "@/types";

export const metadata: Metadata = {
  title: "Browse Cars",
  description: "Browse our full inventory of quality pre-owned vehicles.",
};

interface PageProps {
  searchParams: Promise<{
    make?: string;
    model?: string;
    body_type?: string;
    fuel_type?: string;
    transmission?: string;
    min_price?: string;
    max_price?: string;
    min_year?: string;
    max_year?: string;
    search?: string;
    sort?: SortOption;
    page?: string;
  }>;
}

export default async function CarsPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const filters: CarFilters = {
    make:         params.make,
    model:        params.model,
    body_type:    params.body_type as CarFilters["body_type"],
    fuel_type:    params.fuel_type as CarFilters["fuel_type"],
    transmission: params.transmission as CarFilters["transmission"],
    min_price:    params.min_price ? Number(params.min_price) : undefined,
    max_price:    params.max_price ? Number(params.max_price) : undefined,
    min_year:     params.min_year  ? Number(params.min_year)  : undefined,
    max_year:     params.max_year  ? Number(params.max_year)  : undefined,
    search:       params.search,
  };

  const sort    = (params.sort ?? "newest") as SortOption;
  const page    = Number(params.page ?? 1);

  const [result, makes, priceRange] = await Promise.all([
    getCars(filters, sort, page),
    getDistinctMakes(),
    getPriceRange(),
  ]);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">
              Browse Cars
              {result.total > 0 && (
                <span className="ml-3 text-lg font-normal text-gray-500">
                  ({result.total} available)
                </span>
              )}
            </h1>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="w-full lg:w-72 shrink-0">
              <CarFiltersPanel
                makes={makes}
                priceRange={priceRange}
                currentFilters={filters}
                currentSort={sort}
              />
            </aside>

            {/* Grid */}
            <div className="flex-1">
              <Suspense fallback={<CarGridSkeleton />}>
                <CarGrid result={result} currentPage={page} />
              </Suspense>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
