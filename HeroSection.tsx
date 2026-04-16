"use client";

import { useEffect, useState } from "react";

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?q=80&w=2070')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0a0a0b]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <h1
          className={`font-script text-7xl md:text-9xl text-primary red-glow transition-all duration-1000 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          הדאנג'ן
        </h1>

        <p
          className={`mt-6 text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto transition-all duration-1000 delay-300 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          מועדון האירועים המוביל בישראל
        </p>

        {/* Decorative elements */}
        <div
          className={`mt-8 flex items-center justify-center gap-4 transition-all duration-1000 delay-500 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="w-24 h-px bg-gradient-to-r from-transparent to-primary" />
          <div className="w-3 h-3 border-2 border-primary rotate-45" />
          <div className="w-24 h-px bg-gradient-to-l from-transparent to-primary" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-primary rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
}