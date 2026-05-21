'use client';

import Link from 'next/link';
import Image from 'next/image';
import { GraduationCap, Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSubscribe = (e) => {
    e.preventDefault();
    // Newsletter signup demo action
    alert("Subscribed successfully!");
  };

  return (
    <footer className="relative bg-navy text-slate-200 border-t border-white/5 pt-16 pb-8 overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1920&q=80"
          alt="School students collaborating overlay"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-35 pointer-events-none"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c1222]/60 via-navy/80 to-navy" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* School Info Column */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 text-yellow-brand transition-transform duration-300 group-hover:scale-105">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-extrabold text-sm md:text-base tracking-wider uppercase leading-none">
                Bright Future
              </span>
              <span className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase mt-0.5 leading-none">
                International School
              </span>
            </div>
          </Link>
          <p className="text-xs text-slate-300 leading-relaxed mt-2">
            Nurturing academic excellence, creativity, values, and future-ready global leaders in a modern, safe learning environment.
          </p>
          <div className="flex items-center gap-3 mt-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-skyblue hover:text-navy flex items-center justify-center transition-colors" aria-label="Facebook">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-skyblue hover:text-navy flex items-center justify-center transition-colors" aria-label="Twitter">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-skyblue hover:text-navy flex items-center justify-center transition-colors" aria-label="Instagram">
              <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-skyblue hover:text-navy flex items-center justify-center transition-colors" aria-label="LinkedIn">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h3 className="text-white text-xs font-bold uppercase tracking-widest mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-8 after:h-0.5 after:bg-skyblue">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-3 text-xs">
            <li>
              <Link href="/about" className="hover:text-skyblue transition-all duration-300 flex items-center group relative pl-0 hover:pl-5">
                <ArrowRight className="absolute left-0 w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300" />
                <span>About Our School</span>
              </Link>
            </li>
            <li>
              <Link href="/academics" className="hover:text-skyblue transition-all duration-300 flex items-center group relative pl-0 hover:pl-5">
                <ArrowRight className="absolute left-0 w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300" />
                <span>Academic Programs</span>
              </Link>
            </li>
            <li>
              <Link href="/admissions" className="hover:text-skyblue transition-all duration-300 flex items-center group relative pl-0 hover:pl-5">
                <ArrowRight className="absolute left-0 w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300" />
                <span>Admissions Process</span>
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-skyblue transition-all duration-300 flex items-center group relative pl-0 hover:pl-5">
                <ArrowRight className="absolute left-0 w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300" />
                <span>Campus Gallery</span>
              </Link>
            </li>
            <li>
              <Link href="/events" className="hover:text-skyblue transition-all duration-300 flex items-center group relative pl-0 hover:pl-5">
                <ArrowRight className="absolute left-0 w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300" />
                <span>Events & Notices</span>
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-skyblue transition-all duration-300 flex items-center group relative pl-0 hover:pl-5">
                <ArrowRight className="absolute left-0 w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300" />
                <span>Contact Info</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div className="flex flex-col gap-4 text-xs text-slate-300">
          <h3 className="text-white text-xs font-bold uppercase tracking-widest mb-2 relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-8 after:h-0.5 after:bg-skyblue">
            Contact Us
          </h3>
          <div className="flex items-start gap-3 mt-4">
            <MapPin className="w-5 h-5 text-skyblue shrink-0" />
            <span>123 Education Boulevard, Knowledge City, Country</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-skyblue shrink-0" />
            <a href="tel:+1234567890" className="hover:text-skyblue">+1 234 567 890</a>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 text-skyblue shrink-0" />
            <a href="mailto:info@brightfuture.edu" className="hover:text-skyblue">info@brightfuture.edu</a>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-skyblue shrink-0 mt-0.5" />
            <div>
              <p>Mon - Fri: 8:00 AM - 4:00 PM</p>
              <p>Sat: 9:00 AM - 1:00 PM</p>
            </div>
          </div>
        </div>

        {/* Newsletter Signup Column */}
        <div>
          <h3 className="text-white text-xs font-bold uppercase tracking-widest mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-8 after:h-0.5 after:bg-skyblue">
            Newsletter
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-4">
            Subscribe to our newsletter to receive the latest school announcements and updates.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
            <input
              type="email"
              required
              placeholder="Your email address"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-skyblue transition-colors"
            />
            <button
              type="submit"
              className="w-full py-3 bg-skyblue hover:bg-yellow-brand text-navy font-bold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>

      {/* Footer Bottom Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-center md:text-left">
          <p>© {currentYear} Bright Future International School. All rights reserved.</p>
          <a
            href="https://acubetechnology.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors relative group py-0.5"
          >
            Created by <span className="text-skyblue font-medium group-hover:underline">A Cube Technology</span>
          </a>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
