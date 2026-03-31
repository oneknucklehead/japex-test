import { createClient } from "@/lib/supabase/server";
import type { Car, CarFilters, PaginatedResult, SortOption } from "@/types";

const PER_PAGE = 12;

// ─── Get paginated + filtered cars ───────────────────────────────────────────

export async function getCars(
  filters: CarFilters = {},
  sort: SortOption = "newest",
  page: number = 1
): Promise<PaginatedResult<Car>> {
  const supabase = await createClient();

  let query = supabase
    .from("cars")
    .select("*, images:car_images(id, url, alt, position)", { count: "exact" })
    .eq("is_published", true)
    .eq("is_sold", false);

  // Filters
  if (filters.make)         query = query.ilike("make", filters.make);
  if (filters.model)        query = query.ilike("model", `%${filters.model}%`);
  if (filters.body_type)    query = query.eq("body_type", filters.body_type);
  if (filters.fuel_type)    query = query.eq("fuel_type", filters.fuel_type);
  if (filters.transmission) query = query.eq("transmission", filters.transmission);
  if (filters.min_price)    query = query.gte("price", filters.min_price);
  if (filters.max_price)    query = query.lte("price", filters.max_price);
  if (filters.min_year)     query = query.gte("year", filters.min_year);
  if (filters.max_year)     query = query.lte("year", filters.max_year);
  if (filters.max_odometer) query = query.lte("odometer_km", filters.max_odometer);

  // Full-text search
  if (filters.search) {
    query = query.textSearch("fts", filters.search, {
      type: "websearch",
      config: "english",
    });
  }

  // Sorting
  switch (sort) {
    case "price_asc":   query = query.order("price", { ascending: true });  break;
    case "price_desc":  query = query.order("price", { ascending: false }); break;
    case "year_desc":   query = query.order("year",  { ascending: false }); break;
    case "year_asc":    query = query.order("year",  { ascending: true });  break;
    case "odometer_asc":query = query.order("odometer_km", { ascending: true }); break;
    default:            query = query.order("created_at", { ascending: false });
  }

  // Pagination
  const from = (page - 1) * PER_PAGE;
  query = query.range(from, from + PER_PAGE - 1);

  const { data, count, error } = await query;
  if (error) throw error;

  return {
    data: (data as Car[]) ?? [],
    total: count ?? 0,
    page,
    per_page: PER_PAGE,
    total_pages: Math.ceil((count ?? 0) / PER_PAGE),
  };
}

// ─── Get single car by slug ───────────────────────────────────────────────────

export async function getCarBySlug(slug: string): Promise<Car | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cars")
    .select("*, images:car_images(id, url, alt, position)")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  if (error) return null;

  const car = data as Car;
  if (car.images) {
    car.images = car.images.sort((a, b) => a.position - b.position);
  }

  return car;
}

// ─── Get featured cars for homepage ──────────────────────────────────────────

export async function getFeaturedCars(limit = 6): Promise<Car[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cars")
    .select("*, images:car_images(id, url, alt, position)")
    .eq("is_published", true)
    .eq("is_featured", true)
    .eq("is_sold", false)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) return [];

  return ((data as Car[]) ?? []).map((car) => ({
    ...car,
    images: car.images?.sort((a, b) => a.position - b.position),
  }));
}

// ─── Get distinct makes for filter dropdown ───────────────────────────────────

export async function getDistinctMakes(): Promise<string[]> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("cars")
    .select("make")
    .eq("is_published", true)
    .order("make");

  if (!data) return [];
  return Array.from(new Set(data.map((r) => r.make)));
}

// ─── Get price range for filter slider ───────────────────────────────────────

export async function getPriceRange(): Promise<{ min: number; max: number }> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("cars")
    .select("price")
    .eq("is_published", true)
    .order("price");

  if (!data || data.length === 0) return { min: 0, max: 200000 };

  return {
    min: data[0].price,
    max: data[data.length - 1].price,
  };
}

// ─── Get related cars (same body type, exclude current) ──────────────────────

export async function getRelatedCars(
  bodyType: string,
  excludeId: string,
  limit = 4
): Promise<Car[]> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("cars")
    .select("*, images:car_images(id, url, alt, position)")
    .eq("is_published", true)
    .eq("is_sold", false)
    .eq("body_type", bodyType)
    .neq("id", excludeId)
    .limit(limit);

  return (data as Car[]) ?? [];
}
