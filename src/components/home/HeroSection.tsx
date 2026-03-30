"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function HeroSection() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/cars?search=${encodeURIComponent(query.trim())}`);
    } else {
      router.push("/cars");
    }
  }

  return (
    <section className="relative bg-dark overflow-hidden">
      {/* Gradient mesh background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-800/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-brand-600/20 border border-brand-500/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-brand-400 rounded-full animate-pulse" />
            <span className="text-brand-300 text-sm font-medium">Quality Pre-Owned Vehicles</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl font-black text-white leading-[1.1] tracking-tight mb-6">
            Find your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-300">
              perfect car.
            </span>
            <br />
            The way you deserve.
          </h1>

          <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-lg">
            Browse our curated collection of fully inspected, quality pre-owned vehicles. No hidden fees, no pressure.
          </p>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="relative max-w-lg">
            <div className="flex items-center bg-white rounded-2xl shadow-2xl overflow-hidden">
              <div className="pl-5 pr-2 text-gray-400">
                <Search size={20} />
              </div>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search make, model, or body type…"
                className="flex-1 py-4 px-2 text-gray-900 placeholder-gray-400 text-sm outline-none bg-transparent"
              />
              <div className="pr-2">
                <button
                  type="submit"
                  className="bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors"
                >
                  Search
                </button>
              </div>
            </div>
          </form>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-6 mt-10">
            {[
              { icon: "✅", label: "100% Inspected" },
              { icon: "🔒", label: "Verified History" },
              { icon: "📞", label: "24/7 Support" },
            ].map((badge) => (
              <div key={badge.label} className="flex items-center gap-2 text-sm text-gray-400">
                <span>{badge.icon}</span>
                <span>{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
