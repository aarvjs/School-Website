'use client';

import Hero from '@/components/home/Hero';
import AboutPreview from '@/components/home/AboutPreview';
import CampusLife from '@/components/home/CampusLife';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import AcademicsPreview from '@/components/home/AcademicsPreview';
import SchoolBusAnimation from '@/components/common/SchoolBusAnimation';
import AdmissionCTA from '@/components/home/AdmissionCTA';
import Achievements from '@/components/home/Achievements';
import EventsPreview from '@/components/home/EventsPreview';
import Testimonials from '@/components/home/Testimonials';

export default function Home() {
  return (
    <main className="w-full flex flex-col">
      {/* 1. Full Screen Hero Section */}
      <Hero />

      {/* 2. About Preview & Stats Section */}
      <AboutPreview />

      {/* 3. Campus Life Image Marquee Section */}
      <CampusLife />

      {/* 4. Why Choose Us Features Grid Section */}
      <WhyChooseUs />

      {/* 5. Academic Programs Showcase Section */}
      <AcademicsPreview />

      {/* 6. Scrolling Vector School Bus Animation */}
      <SchoolBusAnimation />

      {/* 7. Admissions Open CTA Section */}
      <AdmissionCTA />

      {/* 8. Achievements Legacy / Counter Section */}
      <Achievements />

      {/* 9. Events & Notices Bulletin Board Section */}
      <EventsPreview />

      {/* 10. Parent/Student Reviews Carousel Section */}
      <Testimonials />
    </main>
  );
}
