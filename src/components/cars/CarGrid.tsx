import { CarCard } from "./CarCard";
import { Pagination } from "@/components/ui/Pagination";
import type { PaginatedResult, Car } from "@/types";

interface CarGridProps {
  result: PaginatedResult<Car>;
  currentPage: number;
}

export function CarGrid({ result, currentPage }: CarGridProps) {
  if (result.data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <span className="text-6xl mb-4">🔍</span>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No cars found</h3>
        <p className="text-gray-500 text-sm">
          Try adjusting your filters or search query.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {result.data.map((car, i) => (
          <CarCard key={car.id} car={car} priority={i < 3 && currentPage === 1} />
        ))}
      </div>

      {result.total_pages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={result.total_pages}
          total={result.total}
          perPage={result.per_page}
        />
      )}
    </div>
  );
}
