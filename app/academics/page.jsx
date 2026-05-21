'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { BookOpen, Monitor, ShieldCheck, Microscope, Award, FileText, CheckCircle } from 'lucide-react';
import PageHero from '@/components/common/PageHero';
import SectionTitle from '@/components/common/SectionTitle';

const divisions = [
  {
    id: "pre-primary",
    title: "Pre-Primary Division",
    sub: "Nursery & Kindergarten (Age 3-5)",
    desc: "Our early childhood curriculum focuses on physical, emotional, and social development through play-based activities, sensory exploration, language games, and fine motor skills training.",
    subjects: ["Sensory Development", "Language & Phonetics", "Basic Numeracy", "Visual & Performing Arts"],
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "primary",
    title: "Primary Division",
    sub: "Grades I - V (Age 6-10)",
    desc: "Fostering strong conceptual understanding in core disciplines. We focus on reading comprehension, logical mathematical calculations, scientific observation, and active teamwork.",
    subjects: ["English Literature & Grammar", "Mathematics Foundation", "Environmental Sciences", "Information Technology Basics"],
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "middle",
    title: "Middle School Division",
    sub: "Grades VI - VIII (Age 11-13)",
    desc: "Introducing advanced science concepts, digital media literacy, and global histories. Students are encouraged to conduct simple laboratory tests and participate in active debates.",
    subjects: ["General Sciences (Physics/Chem/Bio)", "Algebra & Geometry", "World History & Geography", "Coding & Robotics 101"],
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "senior-secondary",
    title: "Senior Secondary Division",
    sub: "Grades IX - XII (Age 14-17)",
    desc: "Prepares students for college entrances, board certifications, and professional career paths. We offer specialized streams to narrow down the academic focus.",
    subjects: ["Board Syllabus Mastery", "Advanced Practical Labs", "Career Counseling Seminars", "Global College Preparation"],
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80"
  }
];

const streams = [
  {
    id: "science",
    name: "Science Stream",
    tagline: "For future engineers, doctors, researchers, and technology creators.",
    subjects: ["Physics", "Chemistry", "Mathematics / Biology", "Computer Science / Biotech", "English Core"],
    image: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "commerce",
    name: "Commerce Stream",
    tagline: "For future entrepreneurs, financial analysts, economists, and corporate leaders.",
    subjects: ["Accountancy", "Business Studies", "Economics", "Entrepreneurship / Applied Math", "English Core"],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=80"
  }
];

const extraCurriculars = [
  { title: "Robotics & AI Club", desc: "Building, wire-routing, and programming microcontroller based sensors and motors.", icon: Monitor },
  { title: "Sports Academy", desc: "Expert coaching in soccer, basketball, swimming, track, and lawn tennis.", icon: Award },
  { title: "Creative & Visual Arts", desc: "Fine arts painting, sculpting, school orchestra band, and dramatic theater arts.", icon: BookOpen },
  { title: "Public Speaking & MUN", desc: "Debating, presentation drills, and Model United Nations simulations for leadership training.", icon: FileText }
];

export default function AcademicsPage() {
  return (
    <main className="w-full flex flex-col bg-school-bg">
      
      {/* 1. Page Hero Banner */}
      <PageHero
        title="Academics & Curriculum"
        subtitle="A balanced, comprehensive, and progressive syllabus designed to nurture critical intellectual skills."
        backgroundImage="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80"
        breadcrumbs={[{ name: "Academics", href: "/academics" }]}
      />

      {/* 2. Divisions Grid (Alternating Rows) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-24">
          
          <SectionTitle
            title="Syllabus Structured For Holistic Excellence"
            subtitle="Academic Divisions"
            center={true}
          />

          {divisions.map((div, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={div.id}
                id={div.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px 0px" }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center scroll-mt-24`}
              >
                
                {/* Image Section */}
                <div className={`lg:col-span-6 relative h-[250px] md:h-[360px] rounded-3xl overflow-hidden shadow-lg border border-gray-100 ${
                  isEven ? 'lg:order-1' : 'lg:order-2'
                }`}>
                  <Image
                    src={div.image}
                    alt={div.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 550px"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>

                {/* Content Section */}
                <div className={`lg:col-span-6 text-left flex flex-col items-start ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}>
                  <span className="text-[10px] text-skyblue font-extrabold uppercase tracking-widest block mb-2">
                    {div.sub}
                  </span>
                  <h3 className="text-navy font-black text-2xl md:text-3xl mb-4 tracking-wide leading-tight">
                    {div.title}
                  </h3>
                  <p className="text-gray-500 text-xs md:text-sm leading-relaxed mb-6">
                    {div.desc}
                  </p>
                  
                  {/* Key subjects tags */}
                  <h4 className="text-navy text-xs font-bold uppercase tracking-wider mb-3">Key Focus Areas:</h4>
                  <div className="grid grid-cols-2 gap-3 w-full">
                    {div.subjects.map((sub, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-gray-600 font-medium">
                        <CheckCircle className="w-4 h-4 text-yellow-brand shrink-0" />
                        <span>{sub}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            );
          })}

        </div>
      </section>

      {/* 3. Specializations (Streams XI-XII) */}
      <section className="py-20 bg-school-bg border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <SectionTitle
            title="Specialized Senior Secondary Disciplines"
            subtitle="Academic Streams"
            center={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
            {streams.map((stream) => (
              <motion.div
                key={stream.id}
                id={stream.id}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-3xl overflow-hidden border border-gray-200/50 shadow-sm hover:shadow-xl transition-shadow flex flex-col scroll-mt-24"
              >
                {/* Stream image banner */}
                <div className="relative h-48 w-full">
                  <Image
                    src={stream.image}
                    alt={stream.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 550px"
                    className="object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/35 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-left">
                    <span className="px-2.5 py-1 rounded bg-yellow-brand text-navy text-[9px] font-extrabold uppercase tracking-widest block mb-2 w-fit">
                      Grade XI - XII
                    </span>
                    <h3 className="text-white font-black text-2xl tracking-wide">{stream.name}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 text-left flex flex-col justify-between flex-grow">
                  <div>
                    <p className="text-gray-500 text-xs md:text-sm leading-relaxed mb-6 font-medium">
                      {stream.tagline}
                    </p>
                    <h4 className="text-navy text-xs font-bold uppercase tracking-wider mb-4 border-b border-gray-50 pb-2">
                      Core Subjects Syllabus:
                    </h4>
                    <div className="flex flex-col gap-2.5">
                      {stream.subjects.map((sub, i) => (
                        <div key={i} className="flex items-center gap-3 text-xs text-gray-600 font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-skyblue shrink-0" />
                          <span>{sub}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Co-Curricular & Special clubs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <SectionTitle
            title="Nurturing Creativity, Leadership, and Physical Growth"
            subtitle="Co-Curricular Activities"
            center={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {extraCurriculars.map((club, idx) => {
              const Icon = club.icon;
              return (
                <motion.div
                  key={idx}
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
                    {club.title}
                  </h4>
                  <p className="text-gray-500 text-[11px] md:text-xs leading-relaxed">
                    {club.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

    </main>
  );
}
