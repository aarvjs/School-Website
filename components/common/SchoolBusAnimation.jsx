'use client';

import { motion } from 'framer-motion';

export default function SchoolBusAnimation() {
  return (
    <div className="w-full overflow-hidden bg-gray-50/50 border-y border-gray-100 py-6 relative h-24 flex items-center select-none">
      
      {/* Road / Lane Marking */}
      <div className="absolute bottom-5 left-0 right-0 h-0.5 bg-gray-200" />
      <div className="absolute bottom-5 left-0 right-0 h-0.5 border-t-2 border-dashed border-gray-300" />

      {/* Animated School Bus */}
      <div className="absolute bottom-6 left-0 animate-bus flex items-end">
        
        {/* SVG Cartoon Bus */}
        <div className="relative w-36 h-14 flex items-end">
          
          {/* Main Bus Frame */}
          <div className="absolute bottom-3 left-0 w-32 h-10 bg-yellow-brand border-2 border-navy rounded-l-lg rounded-r-xl shadow-md flex items-center justify-between px-3 z-10">
            {/* Windows Grid */}
            <div className="flex gap-1">
              <div className="w-4 h-4 bg-navy/20 border border-navy rounded" />
              <div className="w-4 h-4 bg-navy/20 border border-navy rounded" />
              <div className="w-4 h-4 bg-navy/20 border border-navy rounded" />
              <div className="w-4 h-4 bg-navy/20 border border-navy rounded" />
            </div>
            
            {/* School Text */}
            <span className="text-[7px] text-navy font-black tracking-widest uppercase font-mono absolute top-4 left-10">
              SCHOOL BUS
            </span>
          </div>

          {/* Front Engine Hood */}
          <div className="absolute bottom-3 left-[124px] w-4 h-7 bg-yellow-brand border-2 border-l-0 border-navy rounded-r-md z-10">
            {/* Headlight */}
            <div className="absolute right-0.5 bottom-1.5 w-1.5 h-1.5 bg-white border border-navy rounded-full" />
          </div>

          {/* Wheels */}
          <div className="absolute bottom-0.5 left-5 w-6 h-6 bg-navy rounded-full border-2 border-white flex items-center justify-center z-20 animate-spin" style={{ animationDuration: '2s' }}>
            <div className="w-2.5 h-2.5 bg-gray-300 rounded-full flex items-center justify-center">
              <div className="w-1 h-1 bg-navy rounded-full" />
            </div>
          </div>
          <div className="absolute bottom-0.5 left-24 w-6 h-6 bg-navy rounded-full border-2 border-white flex items-center justify-center z-20 animate-spin" style={{ animationDuration: '2s' }}>
            <div className="w-2.5 h-2.5 bg-gray-300 rounded-full flex items-center justify-center">
              <div className="w-1 h-1 bg-navy rounded-full" />
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
