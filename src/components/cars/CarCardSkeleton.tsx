export function CarCardSkeleton() {
  return (
    <div className="card overflow-hidden animate-pulse">
      {/* Image */}
      <div className="aspect-[16/9] skeleton" />

      {/* Content */}
      <div className="p-4 space-y-3">
        <div className="skeleton h-3 w-16 rounded" />
        <div className="skeleton h-5 w-3/4 rounded" />
        <div className="skeleton h-3 w-1/2 rounded" />

        {/* Specs */}
        <div className="flex gap-4">
          <div className="skeleton h-3 w-20 rounded" />
          <div className="skeleton h-3 w-16 rounded" />
          <div className="skeleton h-3 w-14 rounded" />
        </div>

        {/* Price */}
        <div className="flex justify-between items-end pt-1">
          <div className="skeleton h-7 w-28 rounded" />
          <div className="skeleton h-6 w-16 rounded-full" />
        </div>
      </div>
    </div>
  );
}
