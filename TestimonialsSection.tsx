"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "שם / כינוי",
    text: "הגעתי פעם ראשונה עם אישתי רצינו לדבר על מה מלא מדברים, הזווג שנינו הביאיות שהתחלנו",
  },
  {
    name: "שם / כינוי",
    text: "האמת שלא ידענו למה לצפות וקיבלנו את אחד הערבים הכי כיפים, אנשים יפים, סאונד ומועדון מושלם לחוויה",
  },
  {
    name: "שם / כינוי",
    text: "הגעתי פעם ראשונה עם חברים ונקי מלא מדברים, הזווג שנינו הביאיות שהתחלנו, מקום קסום ומיוחד",
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-20 bg-[#0a0a0b] relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?w=1920"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/80 to-[#0a0a0b]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Title */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-primary" />
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            החוויה האישית שלי
          </h2>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-primary" />
        </div>

        {/* Testimonials Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Navigation Buttons */}
            <button
              onClick={goToPrev}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-primary/20 hover:bg-primary/40 rounded-full flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={goToNext}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-primary/20 hover:bg-primary/40 rounded-full flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            {/* Testimonial Card */}
            <div className="px-16">
              <div className="bg-[#0f0f10]/80 backdrop-blur-sm border border-gray-800 rounded-lg p-8 text-center">
                <Quote className="w-10 h-10 text-primary mx-auto mb-6 rotate-180" />

                <div className="mb-6">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center border-2 border-primary">
                    <span className="text-2xl font-bold text-white">
                      {testimonials[currentIndex].name.charAt(0)}
                    </span>
                  </div>
                  <p className="text-primary font-medium mt-3">
                    {testimonials[currentIndex].name}
                  </p>
                </div>

                <p className="text-gray-300 text-lg leading-relaxed">
                  {testimonials[currentIndex].text}
                </p>
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setCurrentIndex(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? "bg-primary w-6"
                      : "bg-gray-600 hover:bg-gray-500"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-sm transition-all duration-300 hover:scale-105">
            לכל האירועים
          </button>
        </div>
      </div>
    </section>
  );
}
