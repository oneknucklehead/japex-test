# 🚗 JAPEX Motors — Pre-Owned Car Marketplace

A full-stack, production-ready car marketplace built with **Next.js 14**, **Supabase**, and **Tailwind CSS**. Inspired by [Carma](https://carma.com.au/).

---

## ✅ Feature Checklist

- [x] Homepage with hero search, body-type filters, featured cars
- [x] Full car listings page with sidebar filters (make, body type, fuel, transmission, price, year, km)
- [x] Full-text search (make, model, variant, description)
- [x] Car detail page with image gallery, specs table, features list
- [x] Enquiry form per car (no payment integration)
- [x] Related cars section
- [x] Lazy loading images via `next/image`
- [x] Skeleton loading states throughout
- [x] SEO: metadata, Open Graph, sitemap, robots.txt
- [x] Admin panel (protected by Supabase Auth)
  - [x] Dashboard with stats
  - [x] Add / Edit / Delete car listings
  - [x] Multi-image upload to Supabase Storage
  - [x] Enquiries inbox (mark as read)
- [x] Mobile responsive
- [x] 100% Free stack

---

## 🛠 Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Framework   | Next.js 14 (App Router)           |
| Styling     | Tailwind CSS                      |
| Database    | Supabase (PostgreSQL)             |
| Auth        | Supabase Auth                     |
| Storage     | Supabase Storage (image CDN)      |
| Deployment  | Vercel (free tier)                |
| Icons       | Lucide React                      |

---

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/your-username/japex-motors.git
cd japex-motors
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) → **New Project**
2. Copy your **Project URL** and **Anon Key** from:
   `Settings → API`
3. Also copy the **Service Role Key** (keep this secret — server only)

### 3. Configure Environment Variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SITE_NAME="JAPEX Motors"
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 4. Set Up the Database

1. In Supabase → **SQL Editor** → **New Query**
2. Paste the entire contents of `src/lib/supabase/schema.sql`
3. Click **Run**

This creates:
- `cars` table with full-text search index
- `car_images` table
- `enquiries` table
- Row Level Security policies
- `car-images` storage bucket

### 5. Create Admin User

In Supabase → **Authentication** → **Users** → **Add User**:
- Enter your admin email & password
- This is the login for `/admin`

### 6. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)
Admin panel: [http://localhost:3000/admin](http://localhost:3000/admin)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Homepage
│   ├── layout.tsx                  # Root layout (fonts, metadata)
│   ├── globals.css                 # Global styles + custom components
│   ├── not-found.tsx               # 404 page
│   ├── sitemap.ts                  # Dynamic sitemap for SEO
│   ├── robots.ts                   # robots.txt
│   ├── cars/
│   │   ├── page.tsx                # Browse cars (filters + grid)
│   │   └── [slug]/page.tsx         # Car detail page
│   ├── admin/
│   │   ├── layout.tsx              # Admin layout (auth guard)
│   │   ├── page.tsx                # Dashboard
│   │   ├── login/page.tsx          # Admin login
│   │   ├── cars/page.tsx           # Manage all listings
│   │   ├── cars/new/page.tsx       # Add new car
│   │   ├── cars/[id]/edit/page.tsx # Edit car
│   │   └── enquiries/page.tsx      # View enquiries
│   └── api/
│       ├── enquiries/route.ts      # POST /api/enquiries
│       └── admin/
│           ├── cars/route.ts       # POST/PATCH cars
│           ├── cars/[id]/route.ts  # DELETE car
│           └── images/route.ts     # POST image upload
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── BodyTypeFilter.tsx
│   │   ├── FeaturedCars.tsx
│   │   └── WhyJapex.tsx
│   ├── cars/
│   │   ├── CarCard.tsx             # Listing card (lazy image)
│   │   ├── CarCardSkeleton.tsx     # Skeleton loader
│   │   ├── CarGrid.tsx             # Paginated grid
│   │   ├── CarGridSkeleton.tsx     # Grid skeleton
│   │   ├── CarFiltersPanel.tsx     # Sidebar filters (URL-driven)
│   │   ├── CarImageGallery.tsx     # Detail page gallery
│   │   ├── CarSpecsTable.tsx       # Specs table
│   │   ├── CarFeaturesList.tsx     # Features chip list
│   │   └── RelatedCars.tsx         # Similar cars section
│   ├── enquiry/
│   │   └── EnquiryForm.tsx         # Enquiry form
│   ├── admin/
│   │   ├── AdminSidebar.tsx        # Side nav
│   │   ├── AdminTopbar.tsx         # Top bar with user menu
│   │   ├── AdminCarTable.tsx       # Cars CRUD table
│   │   ├── CarForm.tsx             # Add/Edit form + image upload
│   │   ├── DashboardStats.tsx      # Stat cards
│   │   ├── EnquiriesTable.tsx      # Enquiries inbox
│   │   ├── RecentListings.tsx      # Recent cars widget
│   │   └── RecentEnquiries.tsx     # Recent enquiries widget
│   └── ui/
│       └── Pagination.tsx          # Page navigation
├── hooks/
│   ├── useCarFilters.ts            # URL-based filter updates
│   └── useImageUpload.ts           # Image upload state management
├── lib/
│   ├── supabase/
│   │   ├── client.ts               # Browser Supabase client
│   │   ├── server.ts               # Server Supabase client (+ admin)
│   │   └── schema.sql              # ⭐ Run this in Supabase SQL Editor
│   └── queries/
│       └── cars.ts                 # All data fetching functions
├── types/
│   └── index.ts                    # TypeScript types for everything
├── utils/
│   └── helpers.ts                  # formatPrice, cn, slugify, etc.
└── middleware.ts                   # Auth guard for /admin routes
```

---

## 🌐 Deploying to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → **Import Project**
3. Add all environment variables from `.env.local`
4. Update `NEXT_PUBLIC_SITE_URL` to your production domain
5. Deploy!

---

## 🔮 What to Build Next

- [ ] **Enquiry email notifications** — Supabase Edge Functions + Resend (free)
- [ ] **WhatsApp CTA button** per listing
- [ ] **Car comparison tool** (select up to 3 cars)
- [ ] **Saved/wishlist cars** (localStorage or Supabase)
- [ ] **Google Maps embed** on contact page
- [ ] **More admin pages**: manage enquiry status, bulk publish/unpublish
- [ ] **Image reordering** via drag-and-drop in CarForm
- [ ] **Analytics** — Vercel Analytics (free) or Plausible

---

## 📄 License

MIT — use freely for JAPEX Motors.
