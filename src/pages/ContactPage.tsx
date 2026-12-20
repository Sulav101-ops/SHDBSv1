import Cleanup from "../assets/images/Sunny Schoolyard with Students and Bus.webp";
import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
  AlertCircle,
  ChevronRight,
  Home,
  ShieldCheck,
} from "lucide-react";
import { SCHOOL_INFO } from "../data/schoolData.ts";
import { PageId } from "../components/Header.tsx";

import { PageHero } from "../components/PageHero.tsx";

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
  onOpenAdmissionModal: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  onOpenAdmissionModal,
}) => {
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    gradeInterest: "Grade 1 - 5",
    subject: "",
    message: "",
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
      name: "",
      email: "",
      phone: "",
      gradeInterest: "Grade 1 - 5",
      subject: "",
      message: "",
    });
    setFormSubmitted(false);
  };

  return (
    <div className="pt-10 sm:pt-28 bg-slate-50 min-h-screen">
      {/* 1. Page Header & Breadcrumbs */}
      <PageHero
        image={Cleanup}
        eyebrow="Campus Visits · Parent & Student Support"
        title="We Are Here to"
        accent="Help You"
        description="Connect with our administrative team, arrange a campus visit, or get answers to your admission and academic questions."
        onNavigate={onNavigate}
        onOpenAdmissionModal={onOpenAdmissionModal}
      />

      {/* 2. Contact Details & Interactive Form */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Official Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-sky-600">
                  Reach Us Directly
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display mt-1">
                  Campus Address & Contacts
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  Our administrative and admissions offices are open Sunday
                  through Friday.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0 border border-sky-100">
                    <MapPin className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      School Location
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {SCHOOL_INFO.address}
                    </p>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Kathmandu Valley, Bagmati Province, Nepal
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-emerald-600 flex items-center justify-center shrink-0 border border-sky-100">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Telephone & Mobile
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Landline:{" "}
                      <a
                        href={`tel:${SCHOOL_INFO.phone}`}
                        className="font-semibold text-[#048cfb] hover:text-sky-700"
                      >
                        {SCHOOL_INFO.phone}
                      </a>
                    </p>
                    <p className="text-xs text-slate-600">
                      Admissions Mobile:{" "}
                      <a
                        href={`tel:${SCHOOL_INFO.mobile}`}
                        className="font-semibold text-[#048cfb] hover:text-sky-700"
                      >
                        {SCHOOL_INFO.mobile}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#048cfb] flex items-center justify-center shrink-0 border border-sky-100">
                    <Mail className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Electronic Mail
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      General Inquiries:{" "}
                      <a
                        href={`mailto:${SCHOOL_INFO.email}`}
                        className="font-semibold text-[#048cfb] hover:text-sky-700"
                      >
                        {SCHOOL_INFO.email}
                      </a>
                    </p>
                    <p className="text-xs text-slate-600">
                      Admissions:{" "}
                      <a
                        href={`mailto:${SCHOOL_INFO.admissionsEmail}`}
                        className="font-semibold text-[#048cfb] hover:text-sky-700"
                      >
                        {SCHOOL_INFO.admissionsEmail}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#048cfb] flex items-center justify-center shrink-0 border border-sky-100">
                    <Clock className="w-5 h-5 text-[#048cfb]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Administrative Hours
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {SCHOOL_INFO.officeHours}
                    </p>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Principal Visiting Hours: 1:00 PM – 3:30 PM (Prior
                      appointment recommended)
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-sky-50/70 border border-sky-100 space-y-2">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>Public Transit Guidance</span>
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Conveniently accessible via ring road feeder minibuses,
                  micro-vans, and school buses. Dedicated visitor parking is
                  available inside the courtyard security gate.
                </p>
              </div>
            </div>

            {/* Right Column: Interactive Inquiry Form */}
            <div className="lg:col-span-7 bg-slate-50 rounded-2xl p-6 sm:p-10 border border-slate-200">
              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 font-display">
                    Inquiry Received Successfully
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you,{" "}
                    <strong className="text-slate-900">{formData.name}</strong>.
                    Our admissions officer will review your message and contact
                    you at{" "}
                    <strong className="text-slate-900">{formData.phone}</strong>{" "}
                    shortly.
                  </p>
                  <button
                    onClick={handleReset}
                    className="mt-4 px-6 py-2.5 bg-[#048cfb] text-white text-xs font-bold rounded-lg cursor-pointer hover:bg-[#0370ca] transition-all shadow-md"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 font-display">
                      Send an Online Inquiry
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Our administrative desk responds within 24 business hours.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Guardian / Parent Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="e.g. Ramesh Karki"
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Phone / Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="e.g. 9851084920"
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="e.g. parent@example.com"
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Grade of Interest
                      </label>
                      <select
                        value={formData.gradeInterest}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            gradeInterest: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb]"
                      >
                        <option>Pre-Primary (Nursery, LKG, UKG)</option>
                        <option>Primary (Grades 1 to 5)</option>
                        <option>Lower Secondary (Grades 6 to 8)</option>
                        <option>Secondary (Grades 9 & 10 SEE)</option>
                        <option>Higher Secondary (+2 Science)</option>
                        <option>Higher Secondary (+2 Management)</option>
                        <option>General Institutional Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Subject / Topic
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      placeholder="e.g. Admission test date and school bus availability"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Message / Question *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Write your question or request a campus tour..."
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#048cfb] hover:bg-[#0370ca] text-white font-bold rounded-lg text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-amber-300" />
                    <span>Submit Inquiry Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
