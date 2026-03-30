import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/utils/helpers";

interface RecentListingsProps {
  listings: {
    id: string;
    slug: string;
    year: number;
    make: string;
    model: string;
    variant: string;
    price: number;
    is_published: boolean;
    is_sold: boolean;
    images?: { url: string; position: number }[];
  }[];
}

export function RecentListings({ listings }: RecentListingsProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <h2 className="font-semibold text-gray-900">Recent Listings</h2>
        <Link href="/admin/cars" className="text-xs text-brand-600 hover:underline font-medium">
          View all →
        </Link>
      </div>
      <div className="divide-y divide-gray-50">
        {listings.map((car) => {
          const cover = car.images?.sort((a, b) => a.position - b.position)[0]?.url;
          return (
            <div key={car.id} className="flex items-center gap-3 px-5 py-3">
              <div className="relative w-12 h-9 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                {cover ? (
                  <Image src={cover} alt="" fill className="object-cover" sizes="48px" />
                ) : (
                  <div className="flex items-center justify-center h-full text-base">🚗</div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {car.year} {car.make} {car.model}
                </p>
                <p className="text-xs text-gray-400 truncate">{car.variant}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm font-semibold text-gray-900">{formatPrice(car.price)}</p>
                <p className={`text-xs font-medium ${car.is_sold ? "text-gray-400" : car.is_published ? "text-green-600" : "text-amber-600"}`}>
                  {car.is_sold ? "Sold" : car.is_published ? "Live" : "Draft"}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
