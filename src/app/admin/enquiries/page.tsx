import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { EnquiriesTable } from "@/components/admin/EnquiriesTable";

export const metadata: Metadata = { title: "Enquiries | Admin" };

export default async function AdminEnquiriesPage() {
  const supabase = await createClient();

  const { data: enquiries } = await supabase
    .from("enquiries")
    .select("*, car:cars(id, year, make, model, variant, slug)")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Enquiries</h1>
        <p className="text-gray-500 mt-1">
          {enquiries?.filter((e) => !e.is_read).length ?? 0} unread enquiries
        </p>
      </div>
      <EnquiriesTable enquiries={enquiries ?? []} />
    </div>
  );
}
