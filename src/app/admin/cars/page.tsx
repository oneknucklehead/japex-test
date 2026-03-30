import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { AdminCarTable } from "@/components/admin/AdminCarTable";

export const metadata: Metadata = { title: "Manage Cars | Admin" };

export default async function AdminCarsPage() {
  const supabase = await createClient();

  const { data: cars } = await supabase
    .from("cars")
    .select("id, slug, year, make, model, variant, price, is_published, is_sold, is_featured, created_at, images:car_images(url, position)")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cars</h1>
          <p className="text-gray-500 mt-1">{cars?.length ?? 0} total listings</p>
        </div>
        <Link href="/admin/cars/new" className="btn-primary">
          <Plus size={18} />
          Add New Car
        </Link>
      </div>

      <AdminCarTable cars={cars ?? []} />
    </div>
  );
}
