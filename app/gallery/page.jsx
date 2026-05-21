'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Eye } from 'lucide-react';
import PageHero from '@/components/common/PageHero';

const galleryItems = [
  { id: 1, category: "Campus", title: "Main Admin & Campus Building", src: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80", height: "h-64" },
  { id: 2, category: "Classroom", title: "Interactive Smart Class Activities", src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=600&q=80", height: "h-80" },
  { id: 3, category: "Labs", title: "Micro-Biology Research Lab", src: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&w=600&q=80", height: "h-72" },
  { id: 4, category: "Sports", title: "Track & Athletics Competitions", src: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=600&q=80", height: "h-96" },
  { id: 5, category: "Events", title: "Creative Art & Cultural Program", src: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80", height: "h-64" },
  { id: 6, category: "Campus", title: "Central Open Green Courtyard", src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80", height: "h-72" },
  { id: 7, category: "Classroom", title: "Primary Grade Reading Sessions", src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80", height: "h-96" },
  { id: 8, category: "Labs", title: "Robotics & Micro-Computing Lab", src: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=600&q=80", height: "h-80" },
  { id: 9, category: "Sports", title: "Inter-School Football Championship", src: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80", height: "h-64" },
  { id: 10, category: "Events", title: "Science & Technology Exhibition", src: "https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?auto=format&fit=crop&w=600&q=80", height: "h-72" }
];

const categories = ["All", "Campus", "Classroom", "Labs", "Sports", "Events"];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxImage, setLightboxImage] = useState(null);

  const filteredItems = activeFilter === "All"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <main className="w-full flex flex-col bg-school-bg">
      
      {/* 1. Page Hero Banner */}
      <PageHero
        title="School Gallery"
        subtitle="A visual compilation of student achievements, labs, campus infrastructure, and sporting achievements."
        backgroundImage="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80"
        breadcrumbs={[{ name: "Gallery", href: "/gallery" }]}
      />

      {/* 2. Filter Bar Tabs */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col items-center">
          
          <div className="flex flex-wrap justify-center gap-3 p-1.5 bg-school-bg border border-gray-200/50 rounded-2xl w-fit max-w-full mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === cat
                    ? "bg-navy text-white shadow-md"
                    : "text-gray-500 hover:text-navy hover:bg-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 3. Masonry Columns Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 w-full">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setLightboxImage(item)}
                  className={`break-inside-avoid mb-6 relative ${item.height} w-full rounded-3xl overflow-hidden border border-gray-200/40 shadow-sm group cursor-zoom-in`}
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    loading="lazy"
                    className="object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 text-left">
                    <span className="w-fit px-2.5 py-1 rounded bg-yellow-brand text-navy text-[9px] font-extrabold uppercase tracking-widest">
                      {item.category}
                    </span>
                    <div className="flex items-center justify-between gap-4">
                      <div className="text-white">
                        <h4 className="font-extrabold text-sm leading-snug">{item.title}</h4>
                      </div>
                      <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white shrink-0">
                        <Eye className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* 4. Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            {/* Close Button overlay */}
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 p-3 rounded-2xl bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Inner Image Card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-4xl w-full h-[60vh] sm:h-[70vh] rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col justify-end"
            >
              <Image
                src={lightboxImage.src}
                alt={lightboxImage.title}
                fill
                sizes="900px"
                className="object-contain bg-black/40 select-none"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/40 to-transparent p-6 text-left relative z-10 pointer-events-none">
                <span className="inline-block px-2.5 py-1 rounded bg-yellow-brand text-navy text-[9px] font-extrabold uppercase tracking-widest mb-2">
                  {lightboxImage.category}
                </span>
                <h3 className="text-white font-extrabold text-lg sm:text-xl">
                  {lightboxImage.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
