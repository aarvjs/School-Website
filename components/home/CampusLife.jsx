'use client';

import SectionTitle from '../common/SectionTitle';
import ImageMarquee from '../common/ImageMarquee';

export default function CampusLife() {
  return (
    <section className="py-20 bg-school-bg border-t border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-4">
        <SectionTitle
          title="A Glimpse Into Our Vibrant Environment"
          subtitle="Campus Life"
          center={true}
        />
        <p className="text-gray-500 text-xs md:text-sm max-w-2xl mx-auto text-center -mt-6 mb-8 font-medium">
          Take a tour through our campus, classrooms, modern labs, expansive resource libraries, athletic facilities, and cultural programs.
        </p>
      </div>

      {/* Infinite image marquee component */}
      <ImageMarquee />
    </section>
  );
}
