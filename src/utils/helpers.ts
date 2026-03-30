import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Merge Tailwind classes safely
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format price → "$48,990"
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

// Format odometer → "63,671 km"
export function formatOdometer(km: number): string {
  return `${new Intl.NumberFormat("en-AU").format(km)} km`;
}

// Generate a slug from car details
export function generateCarSlug(
  year: number,
  make: string,
  model: string,
  variant: string
): string {
  return `${year}-${make}-${model}-${variant}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Get cover image URL for a car
export function getCoverImage(car: {
  images?: { url: string; position: number }[];
}): string | null {
  if (!car.images || car.images.length === 0) return null;
  const sorted = [...car.images].sort((a, b) => a.position - b.position);
  return sorted[0]?.url ?? null;
}

// Supabase Storage URL helper
export function getStorageUrl(path: string): string {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return `${base}/storage/v1/object/public/car-images/${path}`;
}

// Truncate text
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + "…";
}

// Debounce
export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
