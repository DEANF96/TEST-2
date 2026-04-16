"use client";

import { Play } from "lucide-react";

export default function VideoSection() {
  const videos = [
    {
      id: 1,
      thumbnail: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400",
      duration: "0:11",
    },
    {
      id: 2,
      thumbnail: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400",
      duration: "0:22",
    },
    {
      id: 3,
      thumbnail: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400",
      duration: "0:16",
    },
  ];

  return (
    <section className="py-16 bg-[#0a0a0b]">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-primary" />
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            לחצו פליי. התמכרו לחוויה
          </h2>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-primary" />
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden group cursor-pointer"
            >
              <img
                src={video.thumbnail}
                alt={`Video ${video.id}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-300" />

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-primary/80 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                  <Play className="w-8 h-8 text-white fill-white mr-[-4px]" />
                </div>
              </div>

              {/* Duration */}
              <div className="absolute bottom-4 left-4 bg-black/70 px-2 py-1 rounded text-sm text-white">
                {video.duration}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
