'use client';

import Image from 'next/image';

const marqueeImages = [
  { src: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80", alt: "Campus Infrastructure" },
  { src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=600&q=80", alt: "Interactive Classrooms" },
  { src: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&w=600&q=80", alt: "Research Laboratories" },
  { src: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=600&q=80", alt: "Collaborative Library" },
  { src: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=600&q=80", alt: "Sports & Athletics" },
  { src: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80", alt: "Creative Arts Festival" }
];

// Duplicate the list of images to make the infinite loop completely seamless
const items = [...marqueeImages, ...marqueeImages];

export default function ImageMarquee() {
  return (
    <div className="w-full overflow-hidden py-6 bg-school-bg select-none relative">
      
      {/* Visual fade overlays on edges */}
      <div className="absolute left-0 top-0 bottom-0 w-16 md:w-36 bg-gradient-to-r from-school-bg via-school-bg/70 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 md:w-36 bg-gradient-to-l from-school-bg via-school-bg/70 to-transparent z-10 pointer-events-none" />

      {/* Marquee track */}
      <div className="animate-marquee">
        {items.map((img, idx) => (
          <div
            key={idx}
            className="relative w-[280px] md:w-[380px] h-[180px] md:h-[240px] shrink-0 mx-3 md:mx-4 overflow-hidden rounded-2xl border border-gray-200/60 shadow-md group"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 280px, 380px"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            {/* Visual Hover Caption */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <span className="text-white text-xs font-semibold uppercase tracking-wider">
                {img.alt}
              </span>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  );
}
