'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, BookOpen, GraduationCap } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';

const stats = [
  { id: 1, value: "25+", label: "Years Excellence", icon: Award, color: "text-yellow-brand" },
  { id: 2, value: "5000+", label: "Active Students", icon: Users, color: "text-skyblue" },
  { id: 3, value: "150+", label: "Expert Teachers", icon: BookOpen, color: "text-yellow-brand" },
  { id: 4, value: "98%", label: "Passing Result", icon: GraduationCap, color: "text-skyblue" }
];

export default function AboutPreview() {
  return (
    <section className="py-20 bg-school-bg">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Side: Copy and Stats */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          
          <SectionTitle
            title="Building A Foundation For Lifelong Learning"
            subtitle="About Our School"
            center={false}
          />

          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
            Bright Future International School stands at the forefront of modern global education. Since our inception, we have dedicated ourselves to offering a rigorous academic program combined with active sports, performing arts, and moral grounding.
          </p>

          <p className="text-gray-500 text-xs md:text-sm leading-relaxed mb-8">
            Our campus features state-of-the-art labs, a digital library, and smart classes to ensure our students are ready for the challenges of tomorrow.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6 w-full mb-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: stat.id * 0.1 }}
                  className="flex items-center gap-3 p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className={`p-2.5 rounded-xl bg-gray-50 shrink-0 ${stat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xl md:text-2xl font-extrabold text-navy leading-none mb-1">
                      {stat.value}
                    </h4>
                    <p className="text-[10px] md:text-xs text-gray-500 font-semibold tracking-wide uppercase leading-none">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <Link
            href="/about"
            className="px-6 py-3 bg-navy hover:bg-skyblue text-white hover:text-navy font-bold text-xs tracking-wider uppercase rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-md hover:shadow-skyblue/25"
          >
            <span>Learn More About Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

        </div>

        {/* Right Side: Overlapping Image Stack */}
        <div className="lg:col-span-6 relative flex justify-center items-center h-[380px] md:h-[450px]">
          
          {/* Back Card (Classroom) */}
          <motion.div
            initial={{ opacity: 0, x: -30, rotate: -3 }}
            whileInView={{ opacity: 1, x: 0, rotate: -4 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="absolute left-6 top-6 w-[70%] h-[75%] rounded-3xl overflow-hidden shadow-lg border border-white"
          >
            <Image
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=500&q=80"
              alt="Classroom learning"
              fill
              sizes="(max-width: 768px) 70vw, 350px"
              loading="lazy"
              className="object-cover"
            />
          </motion.div>

          {/* Front Card (Active Sports / Students) */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 3 }}
            whileInView={{ opacity: 1, y: 0, rotate: 2 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="absolute right-6 bottom-6 w-[70%] h-[75%] rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-10"
          >
            <Image
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=500&q=80"
              alt="Students smiling"
              fill
              sizes="(max-width: 768px) 70vw, 350px"
              loading="lazy"
              className="object-cover"
            />
          </motion.div>

          {/* Background Accent Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] opacity-15 pointer-events-none -z-10" />

        </div>

      </div>
    </section>
  );
}
