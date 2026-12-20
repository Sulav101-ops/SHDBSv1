import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  Award,
  ShieldCheck,
  ChevronUp,
} from "lucide-react";
import SchoolLogo from "../assets/images/school-logo.webp";
import { SCHOOL_INFO } from "../data/schoolData.ts";

import { PageId } from "./Header.tsx";

interface FooterProps {
  onOpenAdmissionModal: () => void;
  onNavigate?: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenAdmissionModal,
  onNavigate,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNav = (page: PageId) => {
    if (onNavigate) {
      onNavigate(page);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Column 1: School Identity */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-20 h-20 flex items-center justify-center shrink-0">
                <img
                  src={SchoolLogo}
                  alt="Sagarmatha Himal Darsan School logo"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div>
                <h4 className="text-base font-extrabold uppercase tracking-tight font-display text-white">
                  {SCHOOL_INFO.name}
                </h4>
                <p className="text-xs text-amber-400 font-semibold">
                  {SCHOOL_INFO.nepaliName}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Established in 1998 (2055 B.S.), Sagarmatha Himal Darsan Boarding
              School is an English-medium, co-educational institution dedicated
              to academic distinction, high moral character, and joyful holistic
              development.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />{" "}
                Ministry of Education Approved
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-amber-400" /> NEB Affiliated
              </span>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2">
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-4 font-mono">
              Navigation
            </h5>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => handleNav("home")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav("about")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us & Vision
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav("academics")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Academics & Labs
                </button>
              </li>

              <li>
                <button
                  onClick={() => handleNav("events")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Events & Sports
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav("notices")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  News & Circulars
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav("gallery")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Campus Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav("contact")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Academics & Admissions */}
          <div className="lg:col-span-2">
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-4 font-mono">
              Academic Wings
            </h5>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>Montessori Nursery Wing</li>
              <li>Primary Wing (Grades 1–5)</li>
              <li>Lower Secondary (Grades 6–8)</li>
              <li>Secondary (SEE Grades 9–10)</li>
              <li>+2 Science Faculty</li>
              <li>+2 Management Faculty</li>
              <li className="pt-2">
                <button
                  onClick={onOpenAdmissionModal}
                  className="text-sky-400 hover:text-amber-300 font-semibold transition-colors"
                >
                  Apply Online 2026/27 →
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Office */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-4 font-mono">
              School Helpdesk
            </h5>
            <p className="text-xs text-slate-300 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{SCHOOL_INFO.address}</span>
            </p>
            <p className="text-xs text-slate-300 flex items-center gap-2 font-mono tabular-nums">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{SCHOOL_INFO.phone}</span>
            </p>
            <p className="text-xs text-slate-300 flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{SCHOOL_INFO.email}</span>
            </p>
            <div className="pt-2">
              <span className="text-[11px] text-slate-400 block">
                Office Hours: Sunday – Friday (8:30 AM – 4:30 PM)
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Sagarmatha Himal Darsan Boarding
            School. All Rights Reserved.
          </div>

          <div className="flex items-center gap-4">
            <span>School Code: {SCHOOL_INFO.schoolCode}</span>
            <button
              onClick={scrollToTop}
              className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg border border-slate-800 transition-colors flex items-center gap-1.5"
              title="Back to Top"
            >
              <span>Back to Top</span>
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
