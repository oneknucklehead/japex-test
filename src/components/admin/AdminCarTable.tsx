"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Trash2, Eye, EyeOff, ExternalLink } from "lucide-react";
import { formatPrice } from "@/utils/helpers";

interface AdminCarTableProps {
  cars: {
    id: string;
    slug: string;
    year: number;
    make: string;
    model: string;
    variant: string;
    price: number;
    is_published: boolean;
    is_sold: boolean;
    is_featured: boolean;
    created_at: string;
    images?: { url: string; position: number }[];
  }[];
}

export function AdminCarTable({ cars }: AdminCarTableProps) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Are you sure you want to permanently delete "${name}"? This cannot be undone.`)) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/cars/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      router.refresh();
    } catch {
      alert("Failed to delete car. Please try again.");
    } finally {
      setDeletingId(null);
    }
  }

  async function togglePublish(id: string, current: boolean) {
    await fetch("/api/admin/cars", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, is_published: !current }),
    });
    router.refresh();
  }

  if (cars.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-16 text-center">
        <span className="text-5xl mb-4 block">🚗</span>
        <p className="text-gray-500">No cars yet. Add your first listing!</p>
        <Link href="/admin/cars/new" className="btn-primary inline-flex mt-4">
          Add Car
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <th className="px-4 py-3 w-16">Photo</th>
              <th className="px-4 py-3">Car</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {cars.map((car) => {
              const cover = car.images?.sort((a, b) => a.position - b.position)[0]?.url;
              const name  = `${car.year} ${car.make} ${car.model}`;

              return (
                <tr key={car.id} className="hover:bg-gray-50/50 transition-colors">
                  {/* Thumbnail */}
                  <td className="px-4 py-3">
                    <div className="relative w-14 h-10 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                      {cover ? (
                        <Image src={cover} alt={name} fill className="object-cover" sizes="56px" />
                      ) : (
                        <div className="flex items-center justify-center h-full text-lg">🚗</div>
                      )}
                    </div>
                  </td>

                  {/* Car info */}
                  <td className="px-4 py-3">
                    <div className="font-semibold text-gray-900">{name}</div>
                    <div className="text-xs text-gray-400">{car.variant}</div>
                  </td>

                  {/* Price */}
                  <td className="px-4 py-3 font-semibold text-gray-900">
                    {formatPrice(car.price)}
                  </td>

                  {/* Status badges */}
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      {car.is_sold && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 font-medium">
                          Sold
                        </span>
                      )}
                      {car.is_featured && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-brand-50 text-brand-600 font-medium">
                          Featured
                        </span>
                      )}
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        car.is_published
                          ? "bg-green-50 text-green-700"
                          : "bg-red-50 text-red-600"
                      }`}>
                        {car.is_published ? "Published" : "Draft"}
                      </span>
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      {/* View on site */}
                      <Link
                        href={`/cars/${car.slug}`}
                        target="_blank"
                        className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                        title="View on site"
                      >
                        <ExternalLink size={15} />
                      </Link>

                      {/* Toggle publish */}
                      <button
                        onClick={() => togglePublish(car.id, car.is_published)}
                        className="p-2 rounded-lg text-gray-400 hover:text-brand-600 hover:bg-brand-50 transition-colors"
                        title={car.is_published ? "Unpublish" : "Publish"}
                      >
                        {car.is_published ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>

                      {/* Edit */}
                      <Link
                        href={`/admin/cars/${car.id}/edit`}
                        className="p-2 rounded-lg text-gray-400 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                        title="Edit"
                      >
                        <Pencil size={15} />
                      </Link>

                      {/* Delete */}
                      <button
                        onClick={() => handleDelete(car.id, name)}
                        disabled={deletingId === car.id}
                        className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors disabled:opacity-40"
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
