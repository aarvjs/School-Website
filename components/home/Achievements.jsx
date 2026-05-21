'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Trophy, ShieldAlert, Landmark, Sparkles, Award } from 'lucide-react';

const statsData = [
  { id: 1, target: 25, label: "Years Excellence", suffix: "+", icon: Award },
  { id: 2, target: 5000, label: "Alumni Globally", suffix: "+", icon: Landmark },
  { id: 3, target: 150, label: "Qualified Mentors", suffix: "+", icon: Sparkles },
  { id: 4, target: 98, label: "Board Pass Rate", suffix: "%", icon: Trophy }
];

function CounterItem({ target, suffix, label, icon: Icon, delay }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(target);
    if (start === end) return;

    // Adjust step depending on the size of the target
    const duration = 1500; // 1.5 seconds total
    const incrementTime = Math.max(Math.floor(duration / end), 15);
    
    let timer = setInterval(() => {
      start += Math.ceil(end / 40); // larger step for larger numbers
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 25 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="p-8 bg-white/5 border border-white/10 rounded-3xl flex flex-col items-center text-center shadow-xl relative overflow-hidden group hover:border-white/20 transition-colors"
    >
      {/* Background radial highlight */}
      <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-skyblue/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />

      {/* Icon */}
      <div className="p-4 bg-white/5 rounded-2xl text-yellow-brand mb-4 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-6 h-6" />
      </div>

      {/* Number */}
      <span className="text-4xl md:text-5xl font-black text-white tracking-tight mb-2">
        {count}{suffix}
      </span>

      {/* Label */}
      <span className="text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-widest">
        {label}
      </span>
    </motion.div>
  );
}

export default function Achievements() {
  return (
    <section className="py-20 bg-navy text-white relative">
      {/* Background SVG Grid pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff_0.5px,transparent_0.5px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title */}
        <div className="text-center flex flex-col items-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-skyblue mb-2 block">
            School Accomplishments
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
            Our Legacy Of Success
          </h2>
          <div className="h-1 w-12 bg-yellow-brand rounded-full mt-4" />
        </div>

        {/* Counter Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsData.map((stat, idx) => (
            <CounterItem
              key={stat.id}
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
              icon={stat.icon}
              delay={idx * 0.15}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
