'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, CheckSquare, Coins, HelpCircle, FileText, Send, User, Book, Phone } from 'lucide-react';
import PageHero from '@/components/common/PageHero';
import SectionTitle from '@/components/common/SectionTitle';

const steps = [
  { step: "01", title: "Online Enquiry", desc: "Fill out the online enquiry form with parent/student basic details to trigger counselling processes." },
  { step: "02", title: "Campus Interaction", desc: "Visit our campus for a personal meeting with school counselors and an infrastructure tour." },
  { step: "03", title: "Academic Assessment", desc: "A soft competency evaluation for primary levels or assessment test for middle/senior grades." },
  { step: "04", title: "Document Review", desc: "Submit transcript archives, medical charts, and residency records for final office approval." },
  { step: "05", title: "Fee Allocation", desc: "Complete admission fee payments to reserve seats and unlock class schedules." }
];

const documents = [
  "Official Student Birth Certificate copy",
  "Previous school Transfer Certificate (TC) original",
  "Report cards / Academic Transcripts of the preceding grade",
  "Six passport-size student color photographs",
  "Parent / Guardian national identity and address proof records",
  "Medical history forms & child immunization chart"
];

const fees = [
  { grade: "Pre-Primary (Nursery - KG)", admissionFee: "$300", tuitionAnnual: "$2,400", labActivity: "$150" },
  { grade: "Primary School (Grades I - V)", admissionFee: "$400", tuitionAnnual: "$3,200", labActivity: "$250" },
  { grade: "Middle School (Grades VI - VIII)", admissionFee: "$450", tuitionAnnual: "$3,800", labActivity: "$300" },
  { grade: "Senior Secondary (Grades IX - XII)", admissionFee: "$500", tuitionAnnual: "$4,500", labActivity: "$450" }
];

export default function AdmissionsPage() {
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    grade: 'Pre-Primary',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo submission triggers confirmation
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        studentName: '',
        parentName: '',
        phone: '',
        email: '',
        grade: 'Pre-Primary',
        message: ''
      });
    }, 4000);
  };

  return (
    <main className="w-full flex flex-col bg-school-bg">
      
      {/* 1. Page Hero Banner */}
      <PageHero
        title="School Admissions"
        subtitle="Join our community of lifelong learners and critical thinkers. Admissions are open for academic year 2026-27."
        backgroundImage="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80"
        breadcrumbs={[{ name: "Admissions", href: "/admissions" }]}
      />

      {/* 2. Admission Process Steps */}
      <section id="process" className="py-20 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <SectionTitle
            title="Your Path To Bright Future Excellence"
            subtitle="Admission Process"
            center={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 mt-12">
            {steps.map((s, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-6 bg-school-bg border border-gray-200/40 rounded-3xl text-left flex flex-col items-start relative overflow-hidden group hover:border-skyblue/30 transition-colors"
              >
                <span className="text-4xl font-black text-skyblue/25 mb-4 group-hover:text-skyblue/40 transition-colors">
                  {s.step}
                </span>
                <h4 className="text-navy font-extrabold text-base mb-2 tracking-wide">
                  {s.title}
                </h4>
                <p className="text-gray-500 text-[11px] md:text-xs leading-relaxed">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Required Documents & Scholarship */}
      <section id="documents" className="py-20 bg-school-bg border-y border-gray-100 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Documents Checklist Card */}
          <div className="lg:col-span-7 text-left flex flex-col items-start">
            <h3 className="text-navy text-xl font-extrabold flex items-center gap-2 mb-6 border-b border-gray-200/50 pb-4 w-full">
              <ClipboardList className="w-5.5 h-5.5 text-skyblue shrink-0" />
              <span>Required Admission Documents</span>
            </h3>
            
            <div className="flex flex-col gap-4 w-full">
              {documents.map((doc, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 bg-white border border-gray-150 rounded-2xl shadow-sm text-xs font-semibold text-gray-700"
                >
                  <CheckSquare className="w-4 h-4 text-yellow-brand shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Scholarship Details Panel */}
          <div id="scholarships" className="lg:col-span-5 bg-navy text-white rounded-3xl p-8 text-left relative overflow-hidden shadow-2xl border border-white/5 scroll-mt-24">
            <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-skyblue/10 blur-2xl pointer-events-none" />
            <h3 className="text-yellow-brand text-lg font-extrabold uppercase tracking-widest mb-4">
              Scholarship Scheme
            </h3>
            <p className="text-xs text-gray-300 leading-relaxed mb-6">
              Bright Future offers merit-based and need-based financial aid programs. Eligible students receive up to 50% discount on annual tuition fees.
            </p>
            <div className="flex flex-col gap-4 text-xs">
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                <h4 className="font-bold text-white mb-1">Academic Merit Scheme</h4>
                <p className="text-[11px] text-gray-400">Granted to students scoring 95%+ in preceding classes.</p>
              </div>
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                <h4 className="font-bold text-white mb-1">Athletic Excellence Scheme</h4>
                <p className="text-[11px] text-gray-400">Granted to state or national tier school medalists.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Fee Structure Table */}
      <section id="fees" className="py-20 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <SectionTitle
            title="Premium Infrastructures at Progressive Budgets"
            subtitle="Fee Structure Preview"
            center={true}
          />

          <div className="overflow-x-auto w-full mt-12 border border-gray-200/50 rounded-2xl shadow-sm">
            <table className="w-full text-left border-collapse min-w-[600px] text-xs md:text-sm">
              <thead>
                <tr className="bg-navy text-white font-bold tracking-wider uppercase">
                  <th className="px-6 py-4">Grade Category</th>
                  <th className="px-6 py-4">One-Time Admission Fee</th>
                  <th className="px-6 py-4">Annual Tuition Fee</th>
                  <th className="px-6 py-4">Lab / Activity Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {fees.map((fee, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-navy font-bold">{fee.grade}</td>
                    <td className="px-6 py-4 text-gray-600">{fee.admissionFee}</td>
                    <td className="px-6 py-4 text-gray-600">{fee.tuitionAnnual}</td>
                    <td className="px-6 py-4 text-gray-600">{fee.labActivity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <p className="text-gray-400 text-[10px] text-left mt-3 px-2">
            Note: Transport fees and uniform charges are calculated separate depending on routes and sizes. Detailed structure available on request.
          </p>

        </div>
      </section>

      {/* 5. Online Enquiry Form */}
      <section id="enquiry" className="py-20 bg-school-bg border-t border-gray-100 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-4">
          
          <div className="bg-white rounded-3xl border border-gray-200/40 p-8 md:p-12 shadow-xl relative">
            
            <div className="text-center flex flex-col items-center mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-skyblue mb-2 block">
                Contact Admissions Counselor
              </span>
              <h3 className="text-2xl font-black text-navy tracking-wide">
                Online Enquiry Form
              </h3>
              <div className="h-0.5 w-8 bg-yellow-brand rounded-full mt-3" />
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 text-center flex flex-col items-center gap-4 bg-green-50 rounded-2xl border border-green-100"
              >
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-extrabold text-lg shadow-md">
                  ✓
                </div>
                <h4 className="text-green-800 font-extrabold text-base">Enquiry Submitted Successfully</h4>
                <p className="text-xs text-green-700 max-w-sm">
                  Our admissions office has received your request. An expert academic advisor will contact you within one business day.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Student Name */}
                  <div className="flex flex-col items-start gap-1.5 text-xs text-navy font-bold">
                    <label htmlFor="studentName">Student Full Name</label>
                    <div className="relative w-full">
                      <User className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        id="studentName"
                        required
                        value={formData.studentName}
                        onChange={(e) => setFormData({...formData, studentName: e.target.value})}
                        placeholder="Enter student name"
                        className="w-full pl-10 pr-4 py-3 bg-school-bg border border-gray-200 focus:border-skyblue rounded-xl focus:outline-none transition-colors font-medium text-xs text-navy"
                      />
                    </div>
                  </div>

                  {/* Parent Name */}
                  <div className="flex flex-col items-start gap-1.5 text-xs text-navy font-bold">
                    <label htmlFor="parentName">Parent / Guardian Name</label>
                    <div className="relative w-full">
                      <User className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        id="parentName"
                        required
                        value={formData.parentName}
                        onChange={(e) => setFormData({...formData, parentName: e.target.value})}
                        placeholder="Enter parent name"
                        className="w-full pl-10 pr-4 py-3 bg-school-bg border border-gray-200 focus:border-skyblue rounded-xl focus:outline-none transition-colors font-medium text-xs text-navy"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div className="flex flex-col items-start gap-1.5 text-xs text-navy font-bold">
                    <label htmlFor="phone">Contact Number</label>
                    <div className="relative w-full">
                      <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                      <input
                        type="tel"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        placeholder="Enter phone number"
                        className="w-full pl-10 pr-4 py-3 bg-school-bg border border-gray-200 focus:border-skyblue rounded-xl focus:outline-none transition-colors font-medium text-xs text-navy"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex flex-col items-start gap-1.5 text-xs text-navy font-bold">
                    <label htmlFor="email">Email Address</label>
                    <div className="relative w-full">
                      <FileText className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="Enter email address"
                        className="w-full pl-10 pr-4 py-3 bg-school-bg border border-gray-200 focus:border-skyblue rounded-xl focus:outline-none transition-colors font-medium text-xs text-navy"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Grade Applied */}
                  <div className="flex flex-col items-start gap-1.5 text-xs text-navy font-bold">
                    <label htmlFor="grade">Applying Grade</label>
                    <div className="relative w-full">
                      <Book className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                      <select
                        id="grade"
                        value={formData.grade}
                        onChange={(e) => setFormData({...formData, grade: e.target.value})}
                        className="w-full pl-10 pr-4 py-3 bg-school-bg border border-gray-200 focus:border-skyblue rounded-xl focus:outline-none transition-colors font-medium text-xs text-navy cursor-pointer appearance-none"
                      >
                        <option>Pre-Primary</option>
                        <option>Primary School</option>
                        <option>Middle School</option>
                        <option>Senior Secondary</option>
                        <option>Science Stream</option>
                        <option>Commerce Stream</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col items-start gap-1.5 text-xs text-navy font-bold">
                  <label htmlFor="message">Questions or Comments</label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Enter details or queries"
                    className="w-full px-4 py-3 bg-school-bg border border-gray-200 focus:border-skyblue rounded-xl focus:outline-none transition-colors font-medium text-xs text-navy resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-navy hover:bg-skyblue text-white hover:text-navy font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Enquiry</span>
                </button>

              </form>
            )}

          </div>

        </div>
      </section>

    </main>
  );
}
