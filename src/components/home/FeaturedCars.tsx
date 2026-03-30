import { CarCard } from "@/components/cars/CarCard";
import type { Car } from "@/types";

export function FeaturedCars({ cars }: { cars: Car[] }) {
  if (cars.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        No featured cars at the moment. Check back soon!
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {cars.map((car, i) => (
        <CarCard key={car.id} car={car} priority={i < 3} />
      ))}
    </div>
  );
}
