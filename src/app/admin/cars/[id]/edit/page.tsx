import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { CarForm } from "@/components/admin/CarForm";

interface PageProps {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = { title: "Edit Car | Admin" };

export default async function EditCarPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: car } = await supabase
    .from("cars")
    .select("*, images:car_images(*)")
    .eq("id", id)
    .single();

  if (!car) notFound();

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Edit — {car.year} {car.make} {car.model}
        </h1>
        <p className="text-gray-500 mt-1">Update listing details and images.</p>
      </div>
      <CarForm mode="edit" car={car} />
    </div>
  );
}
