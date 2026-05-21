'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, Target, Eye, Shield, Award, Users, BookOpen } from 'lucide-react';
import Link from 'next/link';
import SectionTitle from '@/components/common/SectionTitle';

const values = [
  { id: 1, title: "Academic Excellence", desc: "Rigorous standards coupled with innovative thinking to help students discover their maximum intellectual capacity.", icon: Award },
  { id: 2, title: "Character Integrity", desc: "Instilling deep moral honesty, accountability, and kindness as core guiding principles of daily behavior.", icon: Shield },
  { id: 3, title: "Empathy & Inclusion", desc: "Fostering an inclusive community that respects diverse perspectives, backgrounds, and talents.", icon: Heart },
  { id: 4, title: "Global Collaboration", desc: "Developing communication, digital proficiency, and teamwork required in a highly connected modern world.", icon: Users }
];

const leaders = [
  {
    id: 1,
    name: "Dr. Arthur Pendelton",
    role: "Founder & Chairperson",
    desc: "A visionary academician with over 35 years of global pedagogical consulting experience.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&h=300&q=80"
  },
  {
    id: 2,
    name: "Mrs. Evelyn Hughes",
    role: "School Principal",
    desc: "Dedicated to student-centric growth, progressive discipline, and modern science curriculum integrations.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&h=300&q=80"
  },
  {
    id: 3,
    name: "Mr. Robert Vance",
    role: "Dean of Academics",
    desc: "Oversees research curriculum standards, career counselling, and athletic coaching integrations.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&h=300&q=80"
  }
];

export default function AboutPage() {
  return (
    <main className="w-full flex flex-col bg-school-bg">
      
      {/* 1. Custom Page Hero Section */}
      <section className="relative w-full bg-[#FAF4EE] pt-32 pb-20 overflow-hidden">
        
        {/* Floating particles */}
        <div className="absolute top-[20%] left-[10%] w-3 h-3 rounded-full bg-skyblue opacity-60 animate-particle-1" />
        <div className="absolute top-[40%] left-[5%] w-4 h-4 rounded-full bg-[#FACC15] opacity-55 animate-particle-2" />
        <div className="absolute bottom-[25%] left-[15%] w-3.5 h-3.5 rounded-full bg-orange-400 opacity-60 animate-particle-3" />
        <div className="absolute top-[15%] right-[25%] w-3 h-3 rounded-full bg-[#38BDF8] opacity-55 animate-particle-1" />
        <div className="absolute bottom-[35%] right-[30%] w-4 h-4 rounded-full bg-yellow-brand opacity-60 animate-particle-2" />

        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Column: School Copy content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left gap-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider">
              <span>Established in 2001</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-navy tracking-tight leading-tight">
              Inspiring Young Minds <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
                To Lead & Excel
              </span>
            </h1>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-xl font-medium">
              Bright Future International School is committed to cultivating dynamic thinking, academic excellence, and strong ethical values. We prepare students for future-ready global leadership in a modern and inclusive learning environment.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mt-2">
              <Link
                href="/admissions#enquiry"
                className="px-7 py-3.5 bg-navy hover:bg-[#FAF6EE] text-white hover:text-navy border border-transparent hover:border-[#F1E4C3] font-bold text-xs tracking-wider uppercase rounded-xl transition-all shadow-md text-center cursor-pointer"
              >
                Admission Enquiry
              </Link>
              <Link
                href="#our-story"
                className="px-7 py-3.5 border border-navy/20 hover:border-navy hover:bg-navy/5 text-navy font-bold text-xs tracking-wider uppercase rounded-xl transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Our Legacy</span>
                <span className="w-1.5 h-1.5 rounded-full bg-navy animate-ping" />
              </Link>
            </div>
          </div>

          {/* Right Column: Custom Student cutout & graphics representation */}
          <div className="lg:col-span-5 flex justify-center items-center relative h-[360px] sm:h-[420px] md:h-[460px] w-full">
            
            {/* Orbits Concentric SVG Lines behind student */}
            <div className="absolute inset-0 flex items-center justify-center -z-10 select-none pointer-events-none animate-spin-slow">
              <svg width="400" height="400" viewBox="0 0 400 400" fill="none" className="opacity-30">
                <circle cx="200" cy="200" r="180" stroke="#F1E4C3" strokeWidth="1" strokeDasharray="5 5" />
                <circle cx="200" cy="200" r="140" stroke="#FACC15" strokeWidth="1.5" />
                <circle cx="200" cy="200" r="90" stroke="#FAF6EE" strokeWidth="2" strokeDasharray="2 4" />
              </svg>
            </div>

            {/* Abstract Teal/Green Polygon Shape behind student */}
            <div className="absolute right-[12%] bottom-[12%] w-[220px] sm:w-[280px] h-[220px] sm:h-[280px] bg-teal-600 rounded-3xl -z-10 rotate-12 flex items-start justify-end p-6 select-none opacity-90 shadow-lg transform hover:rotate-[15deg] transition-transform duration-500">
              <span className="text-white/20 font-black text-6xl tracking-widest rotate-90 transform translate-x-4 translate-y-8 uppercase">
                Learn
              </span>
            </div>

            {/* Second decorative light gold shape */}
            <div className="absolute left-[8%] top-[15%] w-[90px] h-[90px] bg-yellow-brand rounded-2xl -z-10 -rotate-12 opacity-80 shadow-md animate-float-medium" />

            {/* Third decorative particle container */}
            <div className="absolute left-[15%] bottom-[15%] bg-white/90 backdrop-blur-sm border border-white/60 p-3 rounded-2xl shadow-md -z-10 animate-float-slow flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-bold text-navy uppercase tracking-wider">Top Tier Academics</span>
            </div>

            {/* Student Portrait cutout Image wrapper */}
            <div className="relative w-[280px] sm:w-[320px] md:w-[340px] h-full flex items-end justify-center overflow-visible">
              <div className="relative w-full h-[85%] rounded-b-full">
                <Image
                  src="/smiling_student_boy.png"
                  alt="Smiling high school student"
                  fill
                  priority
                  sizes="(max-width: 768px) 280px, 340px"
                  className="object-contain object-bottom"
                />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. Our Story Section */}
      <section id="our-story" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-6 text-left">
            <SectionTitle
              title="A Legacy Of Educational Innovation"
              subtitle="Our History"
              center={false}
            />
            <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
              Founded at the dawn of the millennium, Bright Future International School was established to challenge traditional rote learning models. Our founders envisioned an institution where academic rigor meets active, creative discovery.
            </p>
            <p className="text-gray-500 text-xs md:text-sm leading-relaxed mb-4">
              Over the last two decades, our campus has expanded from a modest building to a sprawling, technology-enabled hub featuring state-of-the-art labs, sports arenas, and creative media studios. Yet, our focus remains unchanged: personal student growth and ethical guidance.
            </p>
          </div>

          <div className="lg:col-span-6 relative h-[300px] md:h-[400px] rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
            <Image
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
              alt="School campus courtyard"
              fill
              sizes="(max-width: 768px) 100vw, 600px"
              className="object-cover"
              loading="lazy"
            />
          </div>

        </div>
      </section>

      {/* 3. Mission & Vision Section */}
      <section className="py-20 bg-school-bg">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 bg-white border border-gray-200/50 rounded-3xl shadow-sm text-left flex gap-6 items-start"
          >
            <div className="p-4 bg-skyblue/10 text-skyblue rounded-2xl shrink-0">
              <Target className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-navy font-extrabold text-xl mb-3 uppercase tracking-wider">Our Mission</h3>
              <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                To cultivate dynamic thinking and moral values in students by delivering a robust academic program, promoting co-curricular creativity, and equipping them with digital capabilities for future-ready global leadership.
              </p>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 bg-white border border-gray-200/50 rounded-3xl shadow-sm text-left flex gap-6 items-start"
          >
            <div className="p-4 bg-yellow-brand/10 text-yellow-brand rounded-2xl shrink-0">
              <Eye className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-navy font-extrabold text-xl mb-3 uppercase tracking-wider">Our Vision</h3>
              <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                To be a world-class model of progressive learning where every student feels challenged, supported, and inspired to discover their potential and make a positive, ethical contribution to society.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 4. Core Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <SectionTitle
            title="The Principles That Drive Our Growth"
            subtitle="Core Values"
            center={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="p-6 bg-school-bg border border-gray-200/40 rounded-3xl text-left flex flex-col items-start"
                >
                  <div className="p-3 bg-white border border-gray-150 rounded-2xl text-skyblue mb-5 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-navy font-extrabold text-base mb-2 tracking-wide">
                    {v.title}
                  </h4>
                  <p className="text-gray-500 text-[11px] md:text-xs leading-relaxed">
                    {v.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5. Leadership Team Section */}
      <section className="py-20 bg-school-bg border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <SectionTitle
            title="Guiding Our Journey To Academic Heights"
            subtitle="School Leadership"
            center={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {leaders.map((leader, idx) => (
              <motion.div
                key={leader.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="bg-white rounded-3xl border border-gray-200/40 overflow-hidden shadow-sm hover:shadow-xl transition-shadow flex flex-col items-center p-6 text-center group"
              >
                {/* Photo cutout */}
                <div className="relative w-36 h-36 rounded-2xl overflow-hidden mb-6 border border-gray-150 shadow-inner shrink-0">
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    fill
                    sizes="144px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                
                {/* Info details */}
                <h4 className="text-navy font-extrabold text-lg mb-1 tracking-wide">
                  {leader.name}
                </h4>
                <span className="text-[10px] text-skyblue font-extrabold uppercase tracking-widest block mb-4">
                  {leader.role}
                </span>
                <p className="text-gray-500 text-xs leading-relaxed">
                  {leader.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}
