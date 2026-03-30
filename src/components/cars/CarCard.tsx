import Image from "next/image";
import Link from "next/link";
import { Gauge, Zap, Settings2 } from "lucide-react";
import { formatPrice, formatOdometer, getCoverImage } from "@/utils/helpers";
import type { Car } from "@/types";

interface CarCardProps {
  car: Car;
  priority?: boolean;
}

export function CarCard({ car, priority = false }: CarCardProps) {
  const coverImage = getCoverImage(car);
  const href       = `/cars/${car.slug}`;

  return (
    <Link href={href} className="group card block overflow-hidden">
      {/* Image */}
      <div className="relative aspect-[16/9] bg-gray-100 overflow-hidden">
        {coverImage ? (
          <Image
            src={coverImage}
            alt={`${car.year} ${car.make} ${car.model}`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={priority}
            loading={priority ? "eager" : "lazy"}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
            <span className="text-5xl">🚗</span>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {car.is_featured && (
            <span className="bg-brand-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              Featured
            </span>
          )}
          {car.was_price && (
            <span className="bg-red-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              Sale
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Make / Model */}
        <p className="text-xs text-brand-600 font-semibold uppercase tracking-wider mb-0.5">
          {car.make}
        </p>
        <h3 className="font-bold text-gray-900 text-base leading-tight mb-0.5 group-hover:text-brand-600 transition-colors">
          {car.year} {car.model}
        </h3>
        <p className="text-xs text-gray-400 mb-3">{car.variant}</p>

        {/* Specs row */}
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
          <span className="flex items-center gap-1">
            <Gauge size={13} className="text-gray-400" />
            {formatOdometer(car.odometer_km)}
          </span>
          <span className="flex items-center gap-1">
            <Settings2 size={13} className="text-gray-400" />
            {car.transmission}
          </span>
          <span className="flex items-center gap-1">
            <Zap size={13} className="text-gray-400" />
            {car.fuel_type}
          </span>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between">
          <div>
            {car.was_price && (
              <p className="text-xs text-gray-400 line-through">
                {formatPrice(car.was_price)}
              </p>
            )}
            <p className="text-xl font-black text-gray-900">
              {formatPrice(car.price)}
            </p>
          </div>
          <span className="text-xs font-medium text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
            {car.body_type}
          </span>
        </div>
      </div>
    </Link>
  );
}
