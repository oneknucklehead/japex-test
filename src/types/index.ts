// ─── Car Listing ──────────────────────────────────────────────────────────────

export type BodyType =
  | "SUV"
  | "Sedan"
  | "Hatchback"
  | "Ute"
  | "Wagon"
  | "Coupe"
  | "Van"
  | "People Mover";

export type FuelType =
  | "Petrol"
  | "Diesel"
  | "Hybrid"
  | "Electric"
  | "Plug-in Hybrid";

export type Transmission = "Automatic" | "Manual";

export type DriveType = "FWD" | "RWD" | "AWD" | "4WD";

export type CarCondition = "Excellent" | "Good" | "Fair";

export interface CarImage {
  id: string;
  car_id: string;
  url: string;
  alt: string;
  position: number;      // 0 = primary/cover image
  created_at: string;
}

export interface Car {
  id: string;
  slug: string;          // e.g. "2022-toyota-rav4-xse-awd-hybrid"

  // Identification
  make: string;          // e.g. "Toyota"
  model: string;         // e.g. "RAV4"
  variant: string;       // e.g. "XSE (AWD) Hybrid"
  year: number;

  // Specs
  body_type: BodyType;
  fuel_type: FuelType;
  transmission: Transmission;
  drive_type: DriveType;
  engine: string;        // e.g. "2.5L 4-Cylinder"
  odometer_km: number;
  color_exterior: string;
  color_interior: string;
  seats: number;
  doors: number;
  rego: string;          // registration plate
  rego_expiry: string;   // ISO date

  // Pricing
  price: number;
  was_price?: number;    // strike-through price if on sale

  // Content
  description: string;
  features: string[];    // array of feature strings
  condition: CarCondition;

  // Status
  is_featured: boolean;
  is_sold: boolean;
  is_published: boolean;

  // Relations (joined)
  images?: CarImage[];

  // Timestamps
  created_at: string;
  updated_at: string;
}

// ─── Filters ──────────────────────────────────────────────────────────────────

export interface CarFilters {
  make?: string;
  model?: string;
  body_type?: BodyType;
  fuel_type?: FuelType;
  transmission?: Transmission;
  min_price?: number;
  max_price?: number;
  min_year?: number;
  max_year?: number;
  max_odometer?: number;
  search?: string;
}

export type SortOption =
  | "price_asc"
  | "price_desc"
  | "year_desc"
  | "year_asc"
  | "odometer_asc"
  | "newest";

// ─── Enquiry ──────────────────────────────────────────────────────────────────

export interface Enquiry {
  id: string;
  car_id: string;
  car?: Pick<Car, "id" | "year" | "make" | "model" | "variant">;

  name: string;
  email: string;
  phone: string;
  message: string;

  is_read: boolean;
  created_at: string;
}

export interface EnquiryFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

// ─── Pagination ───────────────────────────────────────────────────────────────

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export interface AdminUser {
  id: string;
  email: string;
  role: "admin" | "super_admin";
}

export interface DashboardStats {
  total_cars: number;
  published_cars: number;
  sold_cars: number;
  total_enquiries: number;
  unread_enquiries: number;
}
