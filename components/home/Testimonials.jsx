'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Parent of Grade 4 Student",
    review: "Bright Future International School has transformed my daughter's confidence. The blend of advanced digital learning with core ethical values creates a truly supportive and high-achieving environment.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5
  },
  {
    id: 2,
    name: "David Chen",
    role: "Senior Secondary Student",
    review: "The robotics labs and computing curriculum are incredible here. Teachers actively encourage us to think independently, experiment, and solve real-world problems rather than just memorizing facts.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5
  },
  {
    id: 3,
    name: "Elena Rostova",
    role: "Parent of Middle School Student",
    review: "The online parent portal and real-time alerts keep us completely synced with our son's weekly syllabus and homework. The school staff is always accessible and highly professional.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-school-bg relative overflow-hidden">
      
      {/* Decorative quotes graphic in background */}
      <div className="absolute top-10 left-10 text-gray-200/50 pointer-events-none select-none hidden md:block">
        <Quote className="w-48 h-48 rotate-180" />
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 relative z-10 flex flex-col items-center">
        
        <SectionTitle
          title="What Our School Community Says"
          subtitle="Testimonials"
          center={true}
        />

        <div className="w-full relative min-h-[250px] md:min-h-[220px] bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-xl mt-6 flex flex-col items-center">
          
          <Quote className="w-8 h-8 text-skyblue/40 mb-6 shrink-0" />

          {/* Testimonial Active Display */}
          <div className="w-full overflow-hidden text-center flex-grow">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="flex flex-col items-center"
              >
                
                {/* Review Text */}
                <p className="text-gray-600 text-sm md:text-base leading-relaxed italic max-w-2xl mb-8">
                  "{testimonials[activeIndex].review}"
                </p>

                {/* Star Ratings */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-brand text-yellow-brand" />
                  ))}
                </div>

                {/* Profile Grid */}
                <div className="flex items-center gap-4 text-left">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gray-150 shadow-sm shrink-0">
                    <Image
                      src={testimonials[activeIndex].image}
                      alt={testimonials[activeIndex].name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-navy font-bold text-sm tracking-wide">
                      {testimonials[activeIndex].name}
                    </h4>
                    <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">
                      {testimonials[activeIndex].role}
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Navigation arrows */}
          <div className="flex items-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-xl bg-school-bg hover:bg-skyblue hover:text-navy border border-gray-100 flex items-center justify-center text-navy transition-colors shadow-sm cursor-pointer"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {/* Slide dots */}
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    activeIndex === idx ? 'w-6 bg-skyblue' : 'bg-gray-200'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-xl bg-school-bg hover:bg-skyblue hover:text-navy border border-gray-100 flex items-center justify-center text-navy transition-colors shadow-sm cursor-pointer"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
