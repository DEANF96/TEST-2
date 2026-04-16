"use client";

import { useState } from "react";
import { X } from "lucide-react";

const galleryImages = [
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400",
  "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400",
  "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=400",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400",
  "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400",
  "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400",
  "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400",
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400",
  "https://images.unsplash.com/photo-1478147427282-58a87a120781?w=400",
  "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400",
  "https://images.unsplash.com/photo-1545128485-c400e7702796?w=400",
  "https://images.unsplash.com/photo-1504680177321-2e6a879aac86?w=400",
  "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=400",
  "https://images.unsplash.com/photo-1520095972714-909e91b038e5?w=400",
  "https://images.unsplash.com/photo-1567443024551-f3e3cc2be870?w=400",
  "https://images.unsplash.com/photo-1559662780-c3bab6f7e00b?w=400",
  "https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?w=400",
  "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=400",
  "https://images.unsplash.com/photo-1523301343968-6a6ebf63c672?w=400",
];

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-16 bg-[#0a0a0b]">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-primary" />
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            הצצה לעולם שלנו
          </h2>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-primary" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
          {galleryImages.map((img, index) => (
            <div
              key={index}
              className="aspect-square img-zoom cursor-pointer rounded-sm"
              onClick={() => setSelectedImage(img)}
            >
              <img
                src={img}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-8">
          <button className="px-8 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-sm transition-all duration-300 hover:scale-105">
            לכל הגלריות
          </button>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white hover:text-primary transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <img
            src={selectedImage.replace("w=400", "w=1200")}
            alt="Selected gallery image"
            className="max-w-full max-h-[90vh] object-contain"
          />
        </div>
      )}
    </section>
  );
}
