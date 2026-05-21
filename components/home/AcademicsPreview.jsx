'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';

const programs = [
  {
    id: 1,
    title: "Pre-Primary",
    age: "Age 3 - 5 Years",
    desc: "Early childhood development centered around playful, experiential learning.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=80",
    href: "/academics#pre-primary"
  },
  {
    id: 2,
    title: "Primary School",
    age: "Classes I - V",
    desc: "Forming strong foundational concepts in languages, math, and social sciences.",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=400&q=80",
    href: "/academics#primary"
  },
  {
    id: 3,
    title: "Middle School",
    age: "Classes VI - VIII",
    desc: "Encouraging scientific inquiry, logical reasoning, and creative writing.",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=400&q=80",
    href: "/academics#middle"
  },
  {
    id: 4,
    title: "Senior Secondary",
    age: "Classes IX - XII",
    desc: "Rigorous preparation for college entrance standards and board exams.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=400&q=80",
    href: "/academics#senior-secondary"
  },
  {
    id: 5,
    title: "Science Stream",
    age: "Grade XI - XII Specialist",
    desc: "Focused study in Physics, Chemistry, Biology, and advanced Calculus.",
    image: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&w=400&q=80",
    href: "/academics#science"
  },
  {
    id: 6,
    title: "Commerce Stream",
    age: "Grade XI - XII Specialist",
    desc: "Professional prep in Accountancy, Business Studies, Economics, and Statistics.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=80",
    href: "/academics#commerce"
  }
];

export default function AcademicsPreview() {
  return (
    <section className="py-20 bg-school-bg">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <SectionTitle
          title="Curriculum Tailored For Global Achievements"
          subtitle="Academic Programs"
          center={true}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {programs.map((prog, idx) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative h-[300px] rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100 flex flex-col justify-end p-6 cursor-pointer"
            >
              {/* Background Image */}
              <Image
                src={prog.image}
                alt={prog.title}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                loading="lazy"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-transparent z-10" />
              <div className="absolute inset-0 bg-navy/10 group-hover:bg-navy/35 transition-colors duration-300 z-10" />

              {/* Content on card */}
              <div className="relative z-20 flex flex-col items-start text-left">
                
                {/* Age limit / Tag */}
                <span className="inline-block px-2.5 py-1 rounded-lg bg-white/10 backdrop-blur-sm text-skyblue font-bold text-[9px] uppercase tracking-wider mb-2 border border-white/5">
                  {prog.age}
                </span>

                {/* Title */}
                <h3 className="text-white font-extrabold text-lg md:text-xl mb-1 tracking-wide leading-tight group-hover:text-yellow-brand transition-colors">
                  {prog.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 text-[10px] md:text-xs leading-relaxed mb-4 opacity-90 group-hover:opacity-100 transition-opacity">
                  {prog.desc}
                </p>

                {/* Arrow link */}
                <Link
                  href={prog.href}
                  className="flex items-center gap-1 text-[10px] md:text-xs font-bold uppercase tracking-widest text-skyblue group-hover:text-white transition-colors"
                >
                  <span>Explore Program</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
