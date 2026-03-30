import type { Metadata } from "next";
import { CarForm } from "@/components/admin/CarForm";

export const metadata: Metadata = { title: "Add New Car | Admin" };

export default function NewCarPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Add New Car</h1>
        <p className="text-gray-500 mt-1">Fill in the details to create a new listing.</p>
      </div>
      <CarForm mode="create" />
    </div>
  );
}
