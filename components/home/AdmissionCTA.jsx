'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FileText, ArrowRight } from 'lucide-react';

export default function AdmissionCTA() {
  return (
    <section className="relative w-full py-20 bg-navy text-white overflow-hidden">
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80"
          alt="Admissions open background"
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover opacity-25 select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
      </div>

      {/* Content Wrapper */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 text-center flex flex-col items-center gap-6">
        
        {/* Banner Tag */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-extrabold uppercase tracking-widest text-skyblue px-4 py-1.5 rounded-full bg-skyblue/10 border border-skyblue/25"
        >
          Enrollment Campaign
        </motion.span>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight max-w-3xl"
        >
          Admissions Open for 2026
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-300 text-xs md:text-sm max-w-xl font-medium leading-relaxed"
        >
          Begin your child's journey in a premier learning environment that fosters academic brilliance, moral intelligence, and creative thinking. Seats are limited for the upcoming batch.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mt-4"
        >
          <Link
            href="/admissions#apply"
            className="px-8 py-3.5 bg-yellow-brand hover:bg-white text-navy font-bold text-xs tracking-wider uppercase rounded-xl transition-all shadow-lg hover:shadow-yellow-brand/20 w-full sm:w-auto text-center cursor-pointer"
          >
            Apply Now
          </Link>
          <Link
            href="/admissions#enquiry"
            className="px-8 py-3.5 border border-white/20 hover:border-white hover:bg-white/5 text-white font-bold text-xs tracking-wider uppercase rounded-xl transition-all w-full sm:w-auto text-center flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>Online Enquiry</span>
          </Link>
        </motion.div>

      </div>

    </section>
  );
}
