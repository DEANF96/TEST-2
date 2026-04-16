"use client";

import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="bg-primary py-6 relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2">
        <div className="flex gap-1">
          <div className="w-1 h-12 bg-white/30" />
          <div className="w-1 h-12 bg-white/50" />
          <div className="w-1 h-12 bg-white/30" />
        </div>
      </div>
      <div className="absolute right-8 top-1/2 -translate-y-1/2">
        <div className="flex gap-1">
          <div className="w-1 h-12 bg-white/30" />
          <div className="w-1 h-12 bg-white/50" />
          <div className="w-1 h-12 bg-white/30" />
        </div>
      </div>

      <div className="container mx-auto px-4 text-center">
        <Link
          href="#events"
          className="inline-block group"
        >
          <h2 className="text-xl md:text-2xl font-bold text-white group-hover:scale-105 transition-transform duration-300">
            לרכישת כרטיסים לאירועים
          </h2>
          <p className="text-white/90 mt-1 text-lg">
            לחץ כאן
          </p>
        </Link>
      </div>
    </section>
  );
}
