'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Trophy, Globe, Award, Sparkles, ChevronRight, Compass } from 'lucide-react';

const heroImages = [
  "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1600&q=80"
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-navy pt-20">
      
      {/* Background Carousel */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.45, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={heroImages[currentSlide]}
              alt={`Campus background ${currentSlide + 1}`}
              fill
              priority
              sizes="100vw"
              className="object-cover select-none"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Navy/Blue Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent z-10" />
      </div>

      {/* Floating Educational Icon Elements (Desktop only) */}
      <div className="hidden lg:block absolute inset-0 z-20 pointer-events-none">
        {/* Book Floater */}
        <div className="absolute left-[8%] top-[25%] animate-float-slow">
          <div className="w-12 h-12 rounded-xl glassmorphism-dark flex items-center justify-center text-yellow-brand shadow-lg">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        {/* Trophy Floater */}
        <div className="absolute left-[38%] top-[18%] animate-float-medium-delayed">
          <div className="w-10 h-10 rounded-xl glassmorphism-dark flex items-center justify-center text-skyblue shadow-lg">
            <Trophy className="w-5 h-5" />
          </div>
        </div>

        {/* Globe Floater */}
        <div className="absolute left-[5%] bottom-[25%] animate-float-medium">
          <div className="w-14 h-14 rounded-2xl glassmorphism-dark flex items-center justify-center text-yellow-brand shadow-lg">
            <Globe className="w-7 h-7" />
          </div>
        </div>

        {/* Award Floater */}
        <div className="absolute right-[45%] bottom-[20%] animate-float-slow-delayed">
          <div className="w-12 h-12 rounded-xl glassmorphism-dark flex items-center justify-center text-skyblue shadow-lg">
            <Award className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="relative z-30 max-w-7xl mx-auto w-full px-4 md:px-8 py-12 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Copy and CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-skyblue/10 border border-skyblue/25 text-skyblue text-[10px] md:text-xs font-bold uppercase tracking-widest"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Admissions Open for 2026</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight"
          >
            Learning Today,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-skyblue via-yellow-brand to-skyblue bg-[length:200%_auto] animate-pulse">
              Leading Tomorrow
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-300 text-sm md:text-base max-w-xl font-medium leading-relaxed"
          >
            A modern school focused on academic excellence, creative discovery, ethical values, and building future-ready global leaders.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <Link
              href="/admissions#apply"
              className="px-8 py-3.5 bg-yellow-brand hover:bg-white text-navy font-bold text-xs tracking-wider uppercase rounded-xl transition-all shadow-lg hover:shadow-yellow-brand/20 text-center cursor-pointer"
            >
              Apply for Admission
            </Link>
            <Link
              href="/gallery"
              className="px-8 py-3.5 border border-white/20 hover:border-white hover:bg-white/5 text-white font-bold text-xs tracking-wider uppercase rounded-xl transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Explore Campus</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

        </div>

        {/* Right Side: Animated Student Illustration Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          {/* Background glowing gradients */}
          <div className="absolute w-[300px] h-[300px] rounded-full bg-skyblue/25 blur-3xl -z-10 animate-pulse" />
          
          {/* Main Visual Student Card */}
          <div className="relative w-[280px] sm:w-[340px] h-[360px] sm:h-[420px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl glassmorphism-dark group flex flex-col justify-end p-6 select-none">
            
            {/* Student Photo */}
            <Image
              src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80"
              alt="Bright Future Student"
              fill
              priority
              sizes="(max-width: 768px) 280px, 340px"
              className="object-cover opacity-85 group-hover:scale-[1.03] transition-transform duration-700"
            />
            
            {/* Dark gradient base on student photo */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/10 to-transparent" />

            {/* Inner Floating Element on Image */}
            <div className="absolute right-4 top-4 bg-yellow-brand/90 backdrop-blur-sm text-navy px-3 py-1.5 rounded-xl border border-navy/10 flex items-center gap-1 shadow-md animate-float-medium">
              <Award className="w-4 h-4" />
              <span className="text-[10px] font-extrabold uppercase tracking-wide">Top Tier School</span>
            </div>

            {/* Student card info */}
            <div className="relative z-10 bg-navy/85 backdrop-blur-md border border-white/15 rounded-2xl p-4 text-left shadow-lg">
              <span className="text-skyblue text-[9px] font-extrabold uppercase tracking-widest block mb-1">
                Bright Future Students
              </span>
              <h3 className="text-white font-extrabold text-sm sm:text-base leading-tight mb-1">
                Creative. Curious. Capable.
              </h3>
              <p className="text-gray-400 text-[10px] leading-relaxed">
                Empowering kids with digital literacy, critical thinking, and holistic character development.
              </p>
            </div>

          </div>

          {/* Decorative Floaters orbiting the Card */}
          <div className="absolute -left-6 bottom-16 animate-float-slow text-yellow-brand z-20">
            <div className="px-3 py-2 bg-navy border border-white/10 rounded-xl flex items-center gap-1.5 shadow-xl">
              <Compass className="w-4 h-4" />
              <span className="text-[9px] font-bold uppercase tracking-wider text-white">Values First</span>
            </div>
          </div>

        </motion.div>

      </div>

    </section>
  );
}
