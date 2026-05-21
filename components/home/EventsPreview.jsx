'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, Bell, ArrowRight, FileText } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';

const upcomingEvents = [
  {
    id: 1,
    title: "Annual Sports Carnival 2026",
    date: "Nov 15, 2026",
    time: "09:00 AM - 04:00 PM",
    desc: "A day of athletic competitive events, team matches, and track championships.",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    title: "Grand Annual Cultural Festival",
    date: "Dec 18, 2026",
    time: "05:00 PM - 09:00 PM",
    desc: "An evening showcasing theatrical plays, choir choirs, and musical band performances.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=400&q=80"
  }
];

const schoolNotices = [
  {
    id: 1,
    title: "Final Datesheet: Mid-Term Examination",
    date: "Oct 01, 2026",
    type: "Academic"
  },
  {
    id: 2,
    title: "Scholarship Scheme Guidelines 2026-27",
    date: "Sep 25, 2026",
    type: "Admission"
  },
  {
    id: 3,
    title: "Summer Vacation Schedules & Holiday Assignments",
    date: "May 20, 2026",
    type: "General"
  }
];

export default function EventsPreview() {
  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <SectionTitle
          title="Stay Informed With Our Latest Happenings"
          subtitle="Events & Notices"
          center={true}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
          
          {/* Left Column: Visual Events (lg:col-span-8) */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <h3 className="text-navy text-lg font-extrabold flex items-center gap-2 border-b border-gray-100 pb-4">
              <Calendar className="w-5 h-5 text-skyblue" />
              <span>Upcoming Campus Events</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="bg-school-bg rounded-3xl overflow-hidden border border-gray-200/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  <div className="relative h-44 w-full">
                    <Image
                      src={evt.image}
                      alt={evt.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 350px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-between flex-grow text-left">
                    <div>
                      <span className="text-[10px] text-skyblue font-extrabold uppercase tracking-wider block mb-2">
                        {evt.date} • {evt.time}
                      </span>
                      <h4 className="text-navy font-bold text-base leading-snug mb-2 group-hover:text-skyblue transition-colors">
                        {evt.title}
                      </h4>
                      <p className="text-gray-500 text-xs leading-relaxed mb-4">
                        {evt.desc}
                      </p>
                    </div>
                    
                    <Link
                      href="/events"
                      className="text-xs font-bold uppercase text-navy hover:text-skyblue flex items-center gap-1 transition-colors mt-auto"
                    >
                      <span>Read Event Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Notices bulletin (lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            <h3 className="text-navy text-lg font-extrabold flex items-center gap-2 border-b border-gray-100 pb-4">
              <Bell className="w-5 h-5 text-yellow-brand" />
              <span>Announcement Board</span>
            </h3>

            <div className="bg-school-bg border border-gray-200/40 rounded-3xl p-6 flex flex-col gap-4">
              {schoolNotices.map((notice) => (
                <div
                  key={notice.id}
                  className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:border-skyblue/30 transition-colors text-left flex gap-3 items-start group"
                >
                  <div className="p-2 bg-gray-50 rounded-xl text-navy group-hover:bg-skyblue/10 group-hover:text-skyblue transition-colors shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[8px] font-black uppercase tracking-wider bg-gray-100 text-gray-500 px-2 py-0.5 rounded">
                        {notice.type}
                      </span>
                      <span className="text-[9px] text-gray-400 font-semibold">{notice.date}</span>
                    </div>
                    <Link
                      href="/events"
                      className="text-xs font-bold text-navy hover:text-skyblue leading-snug transition-colors line-clamp-2"
                    >
                      {notice.title}
                    </Link>
                  </div>
                </div>
              ))}

              <Link
                href="/events"
                className="mt-2 py-3 bg-navy hover:bg-skyblue text-white hover:text-navy text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md text-center"
              >
                View All Announcements
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
