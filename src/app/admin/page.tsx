import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { DashboardStats } from "@/components/admin/DashboardStats";
import { RecentEnquiries } from "@/components/admin/RecentEnquiries";
import { RecentListings } from "@/components/admin/RecentListings";

export const metadata: Metadata = { title: "Dashboard | Admin" };

async function getStats() {
  const supabase = await createClient();

  const [
    { count: total_cars },
    { count: published_cars },
    { count: sold_cars },
    { count: total_enquiries },
    { count: unread_enquiries },
  ] = await Promise.all([
    supabase.from("cars").select("*", { count: "exact", head: true }),
    supabase.from("cars").select("*", { count: "exact", head: true }).eq("is_published", true),
    supabase.from("cars").select("*", { count: "exact", head: true }).eq("is_sold", true),
    supabase.from("enquiries").select("*", { count: "exact", head: true }),
    supabase.from("enquiries").select("*", { count: "exact", head: true }).eq("is_read", false),
  ]);

  return {
    total_cars:        total_cars ?? 0,
    published_cars:    published_cars ?? 0,
    sold_cars:         sold_cars ?? 0,
    total_enquiries:   total_enquiries ?? 0,
    unread_enquiries:  unread_enquiries ?? 0,
  };
}

async function getRecentEnquiries() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("enquiries")
    .select("*, car:cars(id, year, make, model, variant)")
    .order("created_at", { ascending: false })
    .limit(5);
  return data ?? [];
}

async function getRecentListings() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("cars")
    .select("id, slug, year, make, model, variant, price, is_published, is_sold, images:car_images(url, position)")
    .order("created_at", { ascending: false })
    .limit(5);
  return data ?? [];
}

export default async function AdminDashboard() {
  const [stats, enquiries, listings] = await Promise.all([
    getStats(),
    getRecentEnquiries(),
    getRecentListings(),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back to JAPEX Motors admin.</p>
      </div>

      <DashboardStats stats={stats} />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <RecentListings listings={listings} />
        <RecentEnquiries enquiries={enquiries} />
      </div>
    </div>
  );
}
