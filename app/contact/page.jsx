'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, PhoneCall, CheckCircle } from 'lucide-react';
import PageHero from '@/components/common/PageHero';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 4000);
  };

  return (
    <main className="w-full flex flex-col bg-school-bg">
      
      {/* 1. Page Hero Banner */}
      <PageHero
        title="Contact Us"
        subtitle="Get in touch with our administrative office or reach out directly to our admissions counselors."
        backgroundImage="https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=1600&q=80"
        breadcrumbs={[{ name: "Contact", href: "/contact" }]}
      />

      {/* 2. Contact Details & Form Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Details & Buttons (lg:col-span-5) */}
          <div className="lg:col-span-5 text-left flex flex-col gap-8">
            
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-skyblue mb-2 block">
                Office Information
              </span>
              <h3 className="text-3xl font-black text-navy tracking-tight leading-tight mb-4">
                Reach Out Directly
              </h3>
              <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                Whether you have queries regarding curriculum details, fee structures, registration slots, or career vacancies, our team is always ready to guide you.
              </p>
            </div>

            {/* Info Items */}
            <div className="flex flex-col gap-6">
              
              {/* Address */}
              <div className="flex gap-4 items-start">
                <div className="p-3.5 bg-school-bg border border-gray-150 text-skyblue rounded-2xl shrink-0">
                  <MapPin className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h4 className="text-navy font-extrabold text-sm tracking-wide mb-1">Campus Address</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    123 Education Boulevard, Knowledge City, Country
                  </p>
                </div>
              </div>

              {/* Phones */}
              <div className="flex gap-4 items-start">
                <div className="p-3.5 bg-school-bg border border-gray-150 text-skyblue rounded-2xl shrink-0">
                  <Phone className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h4 className="text-navy font-extrabold text-sm tracking-wide mb-1">Telephone Contacts</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    Office desk: <a href="tel:+1234567890" className="hover:text-skyblue font-semibold">+1 234 567 890</a>
                  </p>
                  <p className="text-gray-500 text-xs leading-relaxed mt-0.5">
                    Admissions: <a href="tel:+1234567891" className="hover:text-skyblue font-semibold">+1 234 567 891</a>
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4 items-start">
                <div className="p-3.5 bg-school-bg border border-gray-150 text-skyblue rounded-2xl shrink-0">
                  <Mail className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h4 className="text-navy font-extrabold text-sm tracking-wide mb-1">Electronic Support</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    General queries: <a href="mailto:info@brightfuture.edu" className="hover:text-skyblue font-semibold">info@brightfuture.edu</a>
                  </p>
                  <p className="text-gray-500 text-xs leading-relaxed mt-0.5">
                    Registrar: <a href="mailto:admissions@brightfuture.edu" className="hover:text-skyblue font-semibold">admissions@brightfuture.edu</a>
                  </p>
                </div>
              </div>

              {/* Timings */}
              <div className="flex gap-4 items-start">
                <div className="p-3.5 bg-school-bg border border-gray-150 text-skyblue rounded-2xl shrink-0">
                  <Clock className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h4 className="text-navy font-extrabold text-sm tracking-wide mb-1">Office Hours</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    Monday - Friday: 08:00 AM - 04:00 PM
                  </p>
                  <p className="text-gray-500 text-xs leading-relaxed mt-0.5">
                    Saturday: 09:00 AM - 01:00 PM (Sunday Closed)
                  </p>
                </div>
              </div>

            </div>

            {/* Call and WhatsApp CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full border-t border-gray-100 pt-6 mt-2">
              <a
                href="tel:+1234567890"
                className="flex-1 py-3 px-5 bg-navy hover:bg-[#1a2947] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <PhoneCall className="w-4 h-4 text-skyblue" />
                <span>Call School Desk</span>
              </a>
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>

          </div>

          {/* Right Column: Contact Message Form (lg:col-span-7) */}
          <div className="lg:col-span-7">
            <div className="bg-school-bg border border-gray-200/40 rounded-3xl p-8 md:p-12 shadow-sm text-left">
              
              <h4 className="text-navy font-extrabold text-xl mb-6 border-b border-gray-150 pb-4">
                Leave A Message
              </h4>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 text-center flex flex-col items-center gap-4 bg-green-50 rounded-2xl border border-green-100"
                >
                  <CheckCircle className="w-12 h-12 text-green-500 shrink-0" />
                  <h4 className="text-green-800 font-extrabold text-base">Message Sent Successfully</h4>
                  <p className="text-xs text-green-700 max-w-sm">
                    Thank you for writing to us. Our administrative desk has catalogued your query and will reply via email shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  
                  {/* Name and Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5 text-xs text-navy font-bold">
                      <label htmlFor="name">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Your name"
                        className="w-full px-4 py-3 bg-white border border-gray-200 focus:border-skyblue rounded-xl focus:outline-none transition-colors font-semibold text-xs text-navy"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 text-xs text-navy font-bold">
                      <label htmlFor="email">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="Your email address"
                        className="w-full px-4 py-3 bg-white border border-gray-200 focus:border-skyblue rounded-xl focus:outline-none transition-colors font-semibold text-xs text-navy"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="flex flex-col gap-1.5 text-xs text-navy font-bold">
                    <label htmlFor="subject">Message Subject</label>
                    <input
                      type="text"
                      id="subject"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      placeholder="Reason for contacting us"
                      className="w-full px-4 py-3 bg-white border border-gray-200 focus:border-skyblue rounded-xl focus:outline-none transition-colors font-semibold text-xs text-navy"
                    />
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5 text-xs text-navy font-bold">
                    <label htmlFor="message">Detailed Message</label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Write your details or questions here..."
                      className="w-full px-4 py-3 bg-white border border-gray-200 focus:border-skyblue rounded-xl focus:outline-none transition-colors font-semibold text-xs text-navy resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-navy hover:bg-skyblue text-white hover:text-navy font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* 3. Styled Google Map Embed Placeholder */}
      <section className="w-full h-[350px] md:h-[450px] relative bg-gray-150 overflow-hidden border-t border-gray-100">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1837920138545!2d-73.98773128459365!3d40.757974779326886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25859a22d4b79%3A0x4e775a1e77227e8a!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1642878796851!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          className="grayscale contrast-110 opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-500"
          title="Bright Future International School location map"
        />
      </section>

    </main>
  );
}
