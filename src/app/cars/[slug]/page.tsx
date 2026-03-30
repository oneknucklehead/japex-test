import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CarImageGallery } from "@/components/cars/CarImageGallery";
import { CarSpecsTable } from "@/components/cars/CarSpecsTable";
import { CarFeaturesList } from "@/components/cars/CarFeaturesList";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { RelatedCars } from "@/components/cars/RelatedCars";
import { getCarBySlug, getRelatedCars } from "@/lib/queries/cars";
import { formatPrice, formatOdometer } from "@/utils/helpers";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const car = await getCarBySlug(slug);
  if (!car) return { title: "Car Not Found" };

  return {
    title: `${car.year} ${car.make} ${car.model} ${car.variant}`,
    description: car.description.slice(0, 160),
    openGraph: {
      title: `${car.year} ${car.make} ${car.model}`,
      description: car.description.slice(0, 160),
      images: car.images?.[0]?.url ? [{ url: car.images[0].url }] : [],
    },
  };
}

export default async function CarDetailPage({ params }: PageProps) {
  const { slug } = await params;

  const [car, related] = await Promise.all([
    getCarBySlug(slug),
    getCarBySlug(slug).then((c) =>
      c ? getRelatedCars(c.body_type, c.id) : []
    ),
  ]);

  if (!car) notFound();

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <a href="/" className="hover:text-brand-600">Home</a>
            <span>/</span>
            <a href="/cars" className="hover:text-brand-600">Cars</a>
            <span>/</span>
            <span className="text-gray-900 font-medium">
              {car.year} {car.make} {car.model}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Left: Gallery + Details */}
            <div className="lg:col-span-2 space-y-8">
              <CarImageGallery images={car.images ?? []} carName={`${car.year} ${car.make} ${car.model}`} />

              {/* Title block */}
              <div>
                <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-1">
                  {car.body_type} · {car.fuel_type}
                </p>
                <h1 className="text-3xl font-bold text-gray-900">
                  {car.year} {car.make} {car.model}
                </h1>
                <p className="text-lg text-gray-500 mt-1">{car.variant}</p>

                <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                  <span>{formatOdometer(car.odometer_km)}</span>
                  <span>·</span>
                  <span>{car.transmission}</span>
                  <span>·</span>
                  <span>{car.drive_type}</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">About this car</h2>
                <p className="text-gray-600 leading-relaxed">{car.description}</p>
              </div>

              {/* Specs */}
              <CarSpecsTable car={car} />

              {/* Features */}
              <CarFeaturesList features={car.features} />
            </div>

            {/* Right: Price + Enquiry */}
            <aside className="space-y-6">
              <div className="card p-6 sticky top-24">
                {/* Price */}
                <div className="mb-6">
                  {car.was_price && (
                    <p className="text-sm text-gray-400 line-through">
                      {formatPrice(car.was_price)}
                    </p>
                  )}
                  <p className="text-4xl font-bold text-gray-900">
                    {formatPrice(car.price)}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">Drive Away · No Hidden Fees</p>
                </div>

                {/* Enquire CTA */}
                <EnquiryForm carId={car.id} carName={`${car.year} ${car.make} ${car.model}`} />
              </div>
            </aside>
          </div>

          {/* Related Cars */}
          {related.length > 0 && (
            <section className="mt-20">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Similar Cars</h2>
              <RelatedCars cars={related} />
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
