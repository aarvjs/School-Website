'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Calendar, Newspaper, Download, ArrowRight, Clock, MapPin } from 'lucide-react';
import PageHero from '@/components/common/PageHero';

const notices = [
  { id: 1, title: "Datesheet & Syllabus: Mid-Term Examination 2026", date: "Oct 01, 2026", category: "Academic", file: "mid_term_datesheet.pdf" },
  { id: 2, title: "Guidelines for Scholarship Allocation Scheme 2026-27", date: "Sep 25, 2026", category: "Admission", file: "scholarship_guidelines.pdf" },
  { id: 3, title: "Summer Vacation Schedules & Holiday Home assignments", date: "May 20, 2026", category: "General", file: "summer_holidays_2026.pdf" },
  { id: 4, title: "Revised School Bus Routes & Morning Timing Charts", date: "Mar 10, 2026", category: "General", file: "transport_schedule.pdf" }
];

const events = [
  {
    id: 1,
    title: "Annual Sports Carnival 2026",
    date: "Nov 15, 2026",
    time: "09:00 AM - 04:00 PM",
    venue: "Main Athletics Ground",
    desc: "A day of competitive track championships, relay races, football finals, and martial arts showcases.",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "Grand Annual Cultural Festival",
    date: "Dec 18, 2026",
    time: "05:00 PM - 09:00 PM",
    venue: "Auditorium Hall",
    desc: "Celebrating creative arts with theatrical drama plays, choir orchestrations, folk dances, and live student musical band performances.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "Science & Technology Exhibition",
    date: "Jan 12, 2027",
    time: "10:00 AM - 03:00 PM",
    venue: "Central Labs Hall",
    desc: "Students present functional robotics models, chemistry reactions, energy conservation prototypes, and basic AI programs.",
    image: "https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?auto=format&fit=crop&w=600&q=80"
  }
];

const news = [
  {
    id: 1,
    title: "Bright Future Wins National Spelling Bee Title",
    date: "Sep 18, 2026",
    excerpt: "Our middle school champion secured first place in the national grand finale after spelling 30 complex words correctly.",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    title: "Eco-Club Launches Zero-Waste Campus Campaign",
    date: "Aug 05, 2026",
    excerpt: "Students and teachers collaborated to replace single-use plastics with compostable paper boxes and setup sorting bins.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 3,
    title: "Annual Football Tournament Triumph",
    date: "May 14, 2026",
    excerpt: "The senior boys football team clinched the regional trophy after defeating the reigning champions in a penalty shootout.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=400&q=80"
  }
];

const tabs = [
  { id: "notices", label: "Official Notices", icon: Bell },
  { id: "events", label: "Campus Events", icon: Calendar },
  { id: "news", label: "School News", icon: Newspaper }
];

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState("notices");

  const handleDownload = (fileName) => {
    alert(`Downloading ${fileName}...`);
  };

  return (
    <main className="w-full flex flex-col bg-school-bg">
      
      {/* 1. Page Hero Banner */}
      <PageHero
        title="Events & Announcements"
        subtitle="Keep track of school notices, mid-term academic calendars, annual functions, and achievements."
        backgroundImage="https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?auto=format&fit=crop&w=1600&q=80"
        breadcrumbs={[{ name: "Events", href: "/events" }]}
      />

      {/* 2. Interactive Selector Tabs */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="flex justify-center border-b border-gray-250 mb-12">
            <div className="flex gap-8">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 pb-4 text-sm font-bold uppercase tracking-wider relative transition-colors cursor-pointer ${
                      isActive ? "text-navy" : "text-gray-400 hover:text-navy"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeTabUnderline"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-brand"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Tab Display Panels */}
          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              
              {/* Notices Tab */}
              {activeTab === "notices" && (
                <motion.div
                  key="notices"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-4 max-w-4xl mx-auto"
                >
                  {notices.map((notice) => (
                    <div
                      key={notice.id}
                      className="p-6 bg-school-bg border border-gray-200/50 hover:border-skyblue/30 rounded-3xl text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition-all duration-300"
                    >
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-white border border-gray-150 rounded-2xl text-navy shrink-0">
                          <Bell className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2.5 mb-1.5">
                            <span className="text-[9px] font-black uppercase tracking-wider bg-gray-200 text-gray-500 px-2 py-0.5 rounded">
                              {notice.category}
                            </span>
                            <span className="text-gray-400 text-[10px] font-semibold">{notice.date}</span>
                          </div>
                          <h4 className="text-navy font-bold text-base leading-snug">
                            {notice.title}
                          </h4>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDownload(notice.file)}
                        className="px-5 py-2.5 bg-white border border-gray-200 hover:border-skyblue hover:bg-skyblue/10 text-navy hover:text-skyblue rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0 flex items-center gap-2 w-fit"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download PDF</span>
                      </button>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* Events Tab */}
              {activeTab === "events" && (
                <motion.div
                  key="events"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {events.map((evt) => (
                    <div
                      key={evt.id}
                      className="bg-school-bg border border-gray-200/50 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group text-left"
                    >
                      <div className="relative h-48 w-full">
                        <Image
                          src={evt.image}
                          alt={evt.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 350px"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                      
                      <div className="p-6 flex flex-col justify-between flex-grow">
                        <div>
                          <span className="text-[10px] text-skyblue font-extrabold uppercase tracking-widest block mb-3">
                            {evt.date}
                          </span>
                          <h4 className="text-navy font-extrabold text-base leading-snug mb-3 group-hover:text-skyblue transition-colors">
                            {evt.title}
                          </h4>
                          <p className="text-gray-500 text-xs leading-relaxed mb-4">
                            {evt.desc}
                          </p>
                        </div>

                        <div className="border-t border-gray-150 pt-4 mt-auto flex flex-col gap-2 text-[10px] text-gray-500 font-semibold">
                          <div className="flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-skyblue shrink-0" />
                            <span>{evt.time}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-skyblue shrink-0" />
                            <span>{evt.venue}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* News Tab */}
              {activeTab === "news" && (
                <motion.div
                  key="news"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {news.map((item) => (
                    <div
                      key={item.id}
                      className="bg-school-bg border border-gray-200/50 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group text-left"
                    >
                      <div className="relative h-48 w-full">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 350px"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                      
                      <div className="p-6 flex flex-col justify-between flex-grow">
                        <div>
                          <span className="text-[10px] text-gray-400 font-semibold block mb-2">
                            {item.date}
                          </span>
                          <h4 className="text-navy font-extrabold text-base leading-snug mb-3 group-hover:text-skyblue transition-colors">
                            {item.title}
                          </h4>
                          <p className="text-gray-500 text-xs leading-relaxed mb-4">
                            {item.excerpt}
                          </p>
                        </div>

                        <span className="text-xs font-bold uppercase tracking-wider text-navy hover:text-skyblue flex items-center gap-1.5 transition-colors mt-auto cursor-pointer">
                          <span>Read Full Story</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </section>

    </main>
  );
}
