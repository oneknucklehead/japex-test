import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <span className="text-7xl mb-6">🔍</span>
        <h1 className="text-4xl font-black text-gray-900 mb-3">Page Not Found</h1>
        <p className="text-gray-500 mb-8 max-w-md">
          The page you're looking for doesn't exist, or the car may have already been sold.
        </p>
        <div className="flex gap-3">
          <Link href="/cars" className="btn-primary">
            Browse Cars
          </Link>
          <Link href="/" className="btn-secondary">
            Go Home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
