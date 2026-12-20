import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData.ts';

export const ContactSection: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    gradeInterest: 'Grade 1 - 5',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      return;
    }
    setFormSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      gradeInterest: 'Grade 1 - 5',
      subject: '',
      message: '',
    });
    setFormSubmitted(false);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-700 mb-2">
            <MessageSquare className="w-4 h-4" />
            <span>Connect with Us</span>
            <span aria-hidden="true">·</span>
            <span>Contact & Inquiries</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display text-balance">
            We Welcome Your Questions & Campus Visits
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Whether inquiring about admissions, scheduling a campus tour to view our classrooms and courtyard, or connecting with academic faculty, our helpdesk is here to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details & Location Card */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">School Campus Address</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {SCHOOL_INFO.address}
                  </p>
                  <span className="text-[11px] text-sky-700 font-medium mt-1 inline-block">
                    Easy bus access from all major valley hubs
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Telephone & Hotline</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 font-mono tabular-nums">
                    Helpline: {SCHOOL_INFO.phone}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 font-mono tabular-nums">
                    Admissions Cell: {SCHOOL_INFO.mobile}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Electronic Mail</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    General: {SCHOOL_INFO.email}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Admissions: {SCHOOL_INFO.admissionsEmail}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Administrative Hours</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    {SCHOOL_INFO.officeHours}
                  </p>
                  <span className="text-[11px] text-amber-800 font-medium">
                    Prior appointment recommended for Principal meeting
                  </span>
                </div>
              </div>
            </div>

            {/* Simulated Campus Location Card with Interactive Details */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800">
              <div className="flex items-center justify-between text-xs text-sky-400 mb-2 font-mono">
                <span>CAMPUS_COORDINATES</span>
                <span>27°42'N, 85°19'E</span>
              </div>
              <h4 className="font-bold text-white text-base mb-1">
                Sagarmatha Himal Darsan Campus
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Located in a quiet, serene educational zone with clear views of the northern Himalayan mountain ranges and ample courtyard play space.
              </p>
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 text-xs text-slate-300 flex items-center justify-between">
                <span>Bus Routes: 12 Dedicated Routes</span>
                <span className="text-emerald-400 font-medium">GPS Enabled</span>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs">
            {formSubmitted ? (
              <div className="py-12 text-center flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-display">
                  Inquiry Received Successfully!
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mt-2 leading-relaxed">
                  Thank you, <span className="font-semibold text-slate-800">{formData.name}</span>. Our admissions coordinator will review your inquiry and reach out to you via <span className="font-mono text-slate-800">{formData.phone}</span> within 24 operational hours.
                </p>
                <div className="mt-6 pt-4 border-t border-slate-200 w-full max-w-sm flex justify-center">
                  <button
                    onClick={handleReset}
                    className="px-5 py-2.5 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 font-display">
                    Send an Official Inquiry
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Fill out the inquiry form below and our counseling staff will respond promptly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Parent / Guardian Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ramesh Adhikari"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Primary Contact Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 98510XXXXX"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="parent@example.com"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Grade of Interest
                    </label>
                    <select
                      value={formData.gradeInterest}
                      onChange={(e) => setFormData({ ...formData, gradeInterest: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                    >
                      <option value="Pre-Primary / Montessori">Pre-Primary (Nursery, LKG, UKG)</option>
                      <option value="Primary (Grade 1 - 5)">Primary (Grade 1 – 5)</option>
                      <option value="Lower Secondary (Grade 6 - 8)">Lower Secondary (Grade 6 – 8)</option>
                      <option value="Secondary (SEE Grade 9 - 10)">Secondary (SEE Grade 9 – 10)</option>
                      <option value="+2 Higher Secondary (Science)">+2 Higher Secondary (Science)</option>
                      <option value="+2 Higher Secondary (Management)">+2 Higher Secondary (Management)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Subject or Inquiry Nature
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Admission test syllabus, Bus route pickup"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Inquiry Message / Question *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Please mention any specific questions regarding admission, facilities, or campus visit..."
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">
                    * Required fields. Your information is confidential.
                  </span>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
