'use client';

import { motion } from 'framer-motion';
import { Presentation, Award, ShieldCheck, Trophy, Cpu, Bell } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';

const items = [
  {
    id: 1,
    title: "Smart Classes",
    description: "Every classroom is equipped with interactive whiteboards and digital projectors for engaging visual learning.",
    icon: Presentation,
    color: "text-skyblue bg-skyblue/10"
  },
  {
    id: 2,
    title: "Expert Teachers",
    description: "Highly qualified educators dedicated to personalized mentorship and progressive pedagogy.",
    icon: Award,
    color: "text-yellow-brand bg-yellow-brand/10"
  },
  {
    id: 3,
    title: "Safe Campus",
    description: "24/7 security surveillance, RFID attendance logs, and a dedicated school medical center.",
    icon: ShieldCheck,
    color: "text-skyblue bg-skyblue/10"
  },
  {
    id: 4,
    title: "Sports Facilities",
    description: "Olympic-grade athletic tracks, swimming pool, soccer pitch, and indoor sports arena.",
    icon: Trophy,
    color: "text-yellow-brand bg-yellow-brand/10"
  },
  {
    id: 5,
    title: "Digital Learning",
    description: "Next-gen computing labs, 3D printing equipment, and active robotics programming training.",
    icon: Cpu,
    color: "text-skyblue bg-skyblue/10"
  },
  {
    id: 6,
    title: "Parent Updates",
    description: "Real-time portals providing prompt notifications on attendance, grades, and school calendars.",
    icon: Bell,
    color: "text-yellow-brand bg-yellow-brand/10"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <SectionTitle
          title="Nurturing Academic And Personal Excellence"
          subtitle="Why Choose Us"
          center={true}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="p-8 bg-school-bg rounded-3xl border border-gray-200/50 hover:border-skyblue/30 shadow-sm hover:shadow-xl transition-all flex flex-col items-start text-left group"
              >
                {/* Icon Container */}
                <div className={`p-4 rounded-2xl mb-6 transition-all duration-300 group-hover:scale-110 ${item.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                
                {/* Content */}
                <h3 className="text-navy font-bold text-lg mb-3 tracking-wide group-hover:text-skyblue transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
