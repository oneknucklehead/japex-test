-- ============================================================
-- JAPEX MOTORS — Supabase Database Schema
-- Run this entire file in Supabase → SQL Editor → New Query
-- ============================================================

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ─── CARS TABLE ──────────────────────────────────────────────────────────────

create table public.cars (
  id               uuid primary key default uuid_generate_v4(),
  slug             text unique not null,

  -- Identification
  make             text not null,
  model            text not null,
  variant          text not null default '',
  year             smallint not null,

  -- Specs
  body_type        text not null,
  fuel_type        text not null,
  transmission     text not null,
  drive_type       text not null default 'FWD',
  engine           text not null default '',
  odometer_km      integer not null default 0,
  color_exterior   text not null default '',
  color_interior   text not null default '',
  seats            smallint not null default 5,
  doors            smallint not null default 4,
  rego             text not null default '',
  rego_expiry      date,

  -- Pricing
  price            integer not null,           -- stored in whole dollars
  was_price        integer,

  -- Content
  description      text not null default '',
  features         text[] not null default '{}',
  condition        text not null default 'Good',

  -- Status flags
  is_featured      boolean not null default false,
  is_sold          boolean not null default false,
  is_published     boolean not null default true,

  -- Timestamps
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- Auto-update updated_at
create or replace function public.handle_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger cars_updated_at
  before update on public.cars
  for each row execute procedure public.handle_updated_at();

-- Indexes for fast filtering
create index idx_cars_make         on public.cars (make);
create index idx_cars_body_type    on public.cars (body_type);
create index idx_cars_price        on public.cars (price);
create index idx_cars_year         on public.cars (year);
create index idx_cars_is_published on public.cars (is_published);
create index idx_cars_is_featured  on public.cars (is_featured);

-- Full-text search index (make + model + variant + description)
alter table public.cars
  add column fts tsvector
    generated always as (
      to_tsvector('english',
        coalesce(make, '') || ' ' ||
        coalesce(model, '') || ' ' ||
        coalesce(variant, '') || ' ' ||
        coalesce(description, '')
      )
    ) stored;

create index idx_cars_fts on public.cars using gin(fts);


-- ─── CAR IMAGES TABLE ────────────────────────────────────────────────────────

create table public.car_images (
  id         uuid primary key default uuid_generate_v4(),
  car_id     uuid not null references public.cars(id) on delete cascade,
  url        text not null,
  alt        text not null default '',
  position   smallint not null default 0,
  created_at timestamptz not null default now()
);

create index idx_car_images_car_id on public.car_images (car_id, position);


-- ─── ENQUIRIES TABLE ─────────────────────────────────────────────────────────

create table public.enquiries (
  id         uuid primary key default uuid_generate_v4(),
  car_id     uuid references public.cars(id) on delete set null,
  name       text not null,
  email      text not null,
  phone      text not null default '',
  message    text not null,
  is_read    boolean not null default false,
  created_at timestamptz not null default now()
);

create index idx_enquiries_car_id  on public.enquiries (car_id);
create index idx_enquiries_is_read on public.enquiries (is_read);


-- ─── ROW LEVEL SECURITY ──────────────────────────────────────────────────────

-- Enable RLS on all tables
alter table public.cars        enable row level security;
alter table public.car_images  enable row level security;
alter table public.enquiries   enable row level security;

-- Public can READ published cars
create policy "Public can view published cars"
  on public.cars for select
  using (is_published = true);

-- Public can READ car images
create policy "Public can view car images"
  on public.car_images for select
  using (true);

-- Public can INSERT enquiries
create policy "Public can submit enquiries"
  on public.enquiries for insert
  with check (true);

-- Admins (authenticated users) can do everything
create policy "Admins have full access to cars"
  on public.cars for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admins have full access to images"
  on public.car_images for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admins have full access to enquiries"
  on public.enquiries for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');


-- ─── STORAGE BUCKET ──────────────────────────────────────────────────────────

-- Run this in Supabase → Storage → Create bucket (or via SQL):
insert into storage.buckets (id, name, public)
  values ('car-images', 'car-images', true)
  on conflict do nothing;

-- Public can view car images
create policy "Public can view car images storage"
  on storage.objects for select
  using (bucket_id = 'car-images');

-- Only authenticated users can upload/delete
create policy "Admins can upload car images"
  on storage.objects for insert
  with check (bucket_id = 'car-images' and auth.role() = 'authenticated');

create policy "Admins can delete car images"
  on storage.objects for delete
  using (bucket_id = 'car-images' and auth.role() = 'authenticated');


-- ─── SEED DATA (optional demo listing) ──────────────────────────────────────

insert into public.cars (
  slug, make, model, variant, year,
  body_type, fuel_type, transmission, drive_type, engine,
  odometer_km, color_exterior, color_interior,
  seats, doors, rego, rego_expiry,
  price, description, features,
  is_featured, condition
) values (
  '2023-toyota-landcruiser-gxl-4wd-diesel',
  'Toyota', 'LandCruiser', 'GXL (4WD) Diesel', 2023,
  'SUV', 'Diesel', 'Automatic', '4WD', '2.8L 4-Cyl Turbo Diesel',
  28500, 'White', 'Black Leather',
  7, 4, 'ABC123', '2025-06-30',
  89990,
  'This immaculate 2023 Toyota LandCruiser GXL is in outstanding condition with full service history. Perfect for both city driving and off-road adventures.',
  ARRAY[
    'Apple CarPlay & Android Auto',
    'Reversing Camera',
    'Blind Spot Monitor',
    'Heated Front Seats',
    'Power Tailgate',
    'Roof Rails',
    'LED Headlights',
    'Dual Zone Climate Control'
  ],
  true, 'Excellent'
);
