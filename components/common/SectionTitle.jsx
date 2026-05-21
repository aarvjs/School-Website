'use client';

import { motion } from 'framer-motion';

export default function SectionTitle({ title, subtitle, center = true }) {
  return (
    <div className={`mb-12 flex flex-col ${center ? 'text-center items-center' : 'text-left items-start'}`}>
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="text-xs font-bold uppercase tracking-widest text-skyblue mb-2 block"
      >
        {subtitle}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-2xl md:text-4xl font-extrabold text-navy leading-tight max-w-3xl"
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="h-1 w-12 bg-yellow-brand rounded-full mt-4 origin-left"
      />
    </div>
  );
}
