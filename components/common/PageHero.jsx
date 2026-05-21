'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';

export default function PageHero({ title, subtitle, backgroundImage, breadcrumbs = [] }) {
  return (
    <section className="relative w-full h-[350px] md:h-[450px] flex items-center justify-center overflow-hidden bg-navy text-white pt-20">
      
      {/* Background Image with Parallax Scale */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80"}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45 select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 flex flex-col items-start gap-4">
        
        {/* Breadcrumbs List */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2 text-xs font-semibold tracking-wider text-skyblue/80 uppercase"
        >
          <Link href="/" className="hover:text-skyblue flex items-center gap-1 transition-colors">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <ChevronRight className="w-3 h-3 text-gray-500 shrink-0" />
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-skyblue transition-colors">
                  {crumb.name}
                </Link>
              ) : (
                <span className="text-gray-300">{crumb.name}</span>
              )}
            </div>
          ))}
        </motion.nav>

        {/* Page Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white capitalize leading-tight"
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xs md:text-sm text-gray-300 max-w-2xl font-medium leading-relaxed"
        >
          {subtitle}
        </motion.p>

        {/* Decorative Highlight Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-16 h-1 bg-yellow-brand rounded-full origin-left mt-2"
        />

      </div>

    </section>
  );
}
