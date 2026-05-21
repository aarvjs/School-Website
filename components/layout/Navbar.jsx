'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, GraduationCap } from 'lucide-react';

const dropdownData = {
  academics: {
    title: "Academics",
    links: [
      { name: "Pre-Primary", href: "/academics#pre-primary" },
      { name: "Primary School", href: "/academics#primary" },
      { name: "Middle School", href: "/academics#middle" },
      { name: "Senior Secondary", href: "/academics#senior-secondary" },
      { name: "Science Stream", href: "/academics#science" },
      { name: "Commerce Stream", href: "/academics#commerce" }
    ],
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=400&q=80",
    imageAlt: "Classroom",
    tagline: "Inspiring excellence in academic pursuits."
  },
  admissions: {
    title: "Admissions",
    links: [
      { name: "Admission Process", href: "/admissions#process" },
      { name: "Fee Structure", href: "/admissions#fees" },
      { name: "Required Documents", href: "/admissions#documents" },
      { name: "Scholarship", href: "/admissions#scholarships" },
      { name: "Online Enquiry", href: "/admissions#enquiry" },
      { name: "Apply Now", href: "/admissions#apply" }
    ],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=80",
    imageAlt: "Students",
    tagline: "Begin your journey to global leadership."
  },
  events: {
    title: "Events",
    links: [
      { name: "Upcoming Events", href: "/events#upcoming" },
      { name: "Annual Function", href: "/events#annual" },
      { name: "Sports Day", href: "/events#sports" },
      { name: "Exam Notices", href: "/events#exams" },
      { name: "Holiday Notices", href: "/events#holidays" },
      { name: "News & Updates", href: "/events#news" }
    ],
    image: "https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?auto=format&fit=crop&w=400&q=80",
    imageAlt: "School Event",
    tagline: "Explore extracurricular energy and creativity."
  }
};

const taglines = ["Admissions Open 2026", "Knowledge City, Country"];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [dropdownTimeout, setDropdownTimeout] = useState(null);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const [taglineIndex, setTaglineIndex] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const timer = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % taglines.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleMouseEnter = (key) => {
    if (dropdownTimeout) {
      clearTimeout(dropdownTimeout);
    }
    setActiveDropdown(key);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
    setDropdownTimeout(timeout);
  };

  useEffect(() => {
    return () => {
      if (dropdownTimeout) clearTimeout(dropdownTimeout);
    };
  }, [dropdownTimeout]);

  const toggleMobileAccordion = (key) => {
    setMobileAccordion(mobileAccordion === key ? null : key);
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Academics", href: "/academics", dropdownKey: "academics" },
    { name: "Admissions", href: "/admissions", dropdownKey: "admissions" },
    { name: "Gallery", href: "/gallery" },
    { name: "Events", href: "/events", dropdownKey: "events" },
    { name: "Contact", href: "/contact" }
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-40 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left Side: Separate Logo Container */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-white/60 shadow-lg py-2 px-5 flex items-center shrink-0">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-navy text-yellow-brand transition-transform duration-300 group-hover:scale-105">
              <GraduationCap className="w-5.5 h-5.5" />
            </div>
            <div className="flex flex-col">
              <span className="text-navy font-extrabold text-[12px] md:text-sm tracking-wider uppercase leading-none">
                Bright Future
              </span>
              <span className="text-[9px] text-gray-500 font-semibold tracking-widest uppercase mt-0.5 leading-none">
                International School
              </span>
              <div className="h-3 relative overflow-hidden mt-0.5">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={taglineIndex}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.3 }}
                    className="absolute text-[7px] text-skyblue font-extrabold tracking-wider uppercase whitespace-nowrap"
                  >
                    {taglines[taglineIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation Links Pill Container (Warm Yellow/Cream Glass background) */}
        <div className="hidden lg:flex items-center bg-[#FAF6EE]/95 backdrop-blur-md border border-[#F1E4C3]/80 rounded-full shadow-lg py-1.5 pl-6 pr-2.5 gap-6">
          <nav className="flex items-center gap-1.5">
            {navLinks.map((link) => {
              const hasDropdown = !!link.dropdownKey;
              const isActive = pathname === link.href;

              return (
                <div
                  key={link.name}
                  className="relative py-1"
                  onMouseEnter={() => hasDropdown && handleMouseEnter(link.dropdownKey)}
                  onMouseLeave={() => hasDropdown && handleMouseLeave()}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'bg-navy text-white shadow-sm'
                        : activeDropdown === link.dropdownKey
                        ? 'bg-[#F2E8CE] text-navy'
                        : 'text-navy hover:bg-[#F2E8CE]/60 hover:text-navy'
                    }`}
                  >
                    {link.name}
                    {hasDropdown && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-300 ${
                          activeDropdown === link.dropdownKey ? 'rotate-180 text-navy' : 'text-gray-400'
                        }`}
                      />
                    )}
                  </Link>

                  {/* Mega Dropdown Panel */}
                  {hasDropdown && (
                    <AnimatePresence>
                      {activeDropdown === link.dropdownKey && (
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 15 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[600px] z-50"
                          onMouseEnter={() => handleMouseEnter(link.dropdownKey)}
                          onMouseLeave={handleMouseLeave}
                        >
                          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden grid grid-cols-5">
                            
                            {/* Left: Interactive Menu Items */}
                            <div className="col-span-3 p-6 bg-white flex flex-col justify-between">
                              <div>
                                <h3 className="text-xs font-bold tracking-widest text-skyblue uppercase mb-4">
                                  {dropdownData[link.dropdownKey].title}
                                </h3>
                                <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                                  {dropdownData[link.dropdownKey].links.map((sublink) => (
                                    <Link
                                      key={sublink.name}
                                      href={sublink.href}
                                      className="text-xs font-semibold text-navy/85 hover:text-skyblue hover:translate-x-1 transition-all flex items-center gap-1.5"
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-skyblue" />
                                      {sublink.name}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                              <div className="pt-4 border-t border-gray-50 text-[11px] text-gray-400">
                                {dropdownData[link.dropdownKey].tagline}
                              </div>
                            </div>

                            {/* Right: Visual Image Card */}
                            <div className="col-span-2 relative bg-navy overflow-hidden group/card flex flex-col justify-end p-6 min-h-[220px]">
                              <Image
                                src={dropdownData[link.dropdownKey].image}
                                alt={dropdownData[link.dropdownKey].imageAlt}
                                fill
                                sizes="300px"
                                className="object-cover opacity-60 group-hover/card:scale-105 transition-transform duration-500"
                                loading="lazy"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
                              <div className="relative z-10">
                                <span className="inline-block px-2.5 py-1 rounded bg-yellow-brand text-navy font-bold text-[9px] uppercase tracking-wider mb-2">
                                  Explore
                                </span>
                                <h4 className="text-white font-bold text-sm leading-tight mb-1">
                                  Bright Future Excellence
                                </h4>
                                <p className="text-gray-300 text-[10px] leading-snug">
                                  Nurturing academic curiosity and modern leadership skills.
                                </p>
                              </div>
                            </div>

                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Social Icons & Apply Now Button inside Nav Pill */}
          <div className="flex items-center gap-2.5 pl-4 border-l border-[#F1E4C3]">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-7.5 h-7.5 rounded-full bg-navy/5 hover:bg-navy/10 text-navy flex items-center justify-center transition-all duration-300"
              aria-label="Instagram"
            >
              <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-7.5 h-7.5 rounded-full bg-navy/5 hover:bg-navy/10 text-navy flex items-center justify-center transition-all duration-300"
              aria-label="Facebook"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
            </a>
            <Link
              href="/admissions#apply"
              className="px-5 py-2.5 bg-navy hover:bg-skyblue text-white hover:text-navy font-bold text-[10px] tracking-wider uppercase rounded-full transition-all duration-300 shadow-sm cursor-pointer whitespace-nowrap"
            >
              Apply Now
            </Link>
          </div>
        </div>

        {/* Right Side: Mobile Hamburger Trigger Pill */}
        <div className="lg:hidden bg-[#FAF6EE]/95 backdrop-blur-md border border-[#F1E4C3]/80 rounded-full shadow-lg p-1 flex items-center shrink-0">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full text-navy hover:bg-navy/5 transition-colors focus:outline-none flex items-center justify-center w-10 h-10"
            aria-label="Toggle navigation menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="relative">
              <motion.path
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                animate={mobileMenuOpen ? { d: "M 5 5 L 19 19" } : { d: "M 4 6 L 20 6" }}
                transition={{ duration: 0.3 }}
              />
              <motion.path
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.2 }}
                d="M 4 12 L 20 12"
              />
              <motion.path
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                animate={mobileMenuOpen ? { d: "M 5 19 L 19 5" } : { d: "M 4 18 L 20 18" }}
                transition={{ duration: 0.3 }}
              />
            </svg>
          </button>
        </div>

      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed inset-x-4 top-24 z-50 bg-[#FAF6EE]/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-[#F1E4C3]/80 p-6 overflow-y-auto max-h-[calc(100vh-120px)]"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => {
                const hasDropdown = !!link.dropdownKey;
                const isAccordionOpen = mobileAccordion === link.dropdownKey;

                return (
                  <div key={link.name} className="border-b border-gray-150 pb-2 last:border-0 last:pb-0">
                    {hasDropdown ? (
                      <div>
                        <button
                          onClick={() => toggleMobileAccordion(link.dropdownKey)}
                          className="flex items-center justify-between w-full text-left text-sm font-bold text-navy py-1"
                        >
                          {link.name}
                          <ChevronDown
                            className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${
                              isAccordionOpen ? 'rotate-180 text-skyblue' : ''
                            }`}
                          />
                        </button>
                        
                        {/* Accordion panel */}
                        <AnimatePresence initial={false}>
                          {isAccordionOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <div className="grid grid-cols-1 gap-2 pt-2 pb-1 pl-4">
                                {dropdownData[link.dropdownKey].links.map((sublink) => (
                                  <Link
                                    key={sublink.name}
                                    href={sublink.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-xs font-semibold text-navy/80 hover:text-skyblue py-1 block"
                                  >
                                    {sublink.name}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block text-sm font-bold text-navy py-1 hover:text-skyblue"
                      >
                        {link.name}
                      </Link>
                    )}
                  </div>
                );
              })}

              <Link
                href="/admissions#apply"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 w-full text-center py-3 bg-navy hover:bg-skyblue text-white hover:text-navy font-bold text-xs tracking-wider uppercase rounded-xl transition-all shadow-md"
              >
                Apply Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
