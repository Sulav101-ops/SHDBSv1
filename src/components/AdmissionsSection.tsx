import React, { useState } from 'react';
import { GraduationCap, CheckCircle2, Download, ArrowRight, HelpCircle, FileCheck, Calendar, Calculator } from 'lucide-react';
import { ADMISSION_STEPS, FEE_STRUCTURE, SCHOOL_INFO } from '../data/schoolData.ts';

interface AdmissionsSectionProps {
  onOpenAdmissionModal: () => void;
}

export const AdmissionsSection: React.FC<AdmissionsSectionProps> = ({ onOpenAdmissionModal }) => {
  const [selectedGradeFee, setSelectedGradeFee] = useState<number>(0);
  const [transportSelected, setTransportSelected] = useState<boolean>(true);
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);

  const baseFee = FEE_STRUCTURE[selectedGradeFee];
  const estTransportFee = transportSelected ? 2200 : 0;

  const handleDownloadProspectus = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 4000);
  };

  const requirementsList = [
    'Official Birth Registration Certificate (issued by Local Municipality)',
    'Previous School Transfer Certificate (TC) & Character Certificate (for Grade 1+)',
    'Original or verified copy of the most recent academic progress report card',
    'Two recent passport-sized color photographs of the student',
    'One passport-sized photograph of each parent/guardian',
    'Medical health summary form detailing blood group and known allergies',
  ];

  return (
    <section id="admissions" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-700 mb-2">
            <span>Admissions 2026/2027</span>
            <span aria-hidden="true">·</span>
            <span>Session Open</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display text-balance">
            Begin Your Child's Journey of Academic Distinction
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            We welcome students from all backgrounds who share our enthusiasm for learning, values, and community. Discover our transparent 4-step admission journey, eligibility standards, and accessible fee structures.
          </p>
        </div>

        {/* Step-by-Step Admission Process */}
        <div className="mb-20">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            <span>Application Roadmap</span>
            <span aria-hidden="true">·</span>
            <span>4 Simple Steps</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 font-display mb-8">
            How to Enroll at Sagarmatha Himal Darsan
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADMISSION_STEPS.map((step, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6 relative hover:border-sky-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl font-extrabold font-display text-sky-600/40 block mb-2">
                    {step.step}
                  </span>
                  <h4 className="font-bold text-slate-900 text-base mb-2">{step.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-200/80 flex items-center text-xs font-semibold text-sky-700">
                  <span>Step {idx + 1} of 4</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Requirements & Key Documents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 items-stretch">
          <div className="lg:col-span-7 bg-slate-900 text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400 mb-2">
                <FileCheck className="w-4 h-4" />
                <span>Eligibility & Documentation</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-display text-white mb-6">
                Admission Requirements
              </h3>

              <ul className="space-y-3.5 mb-8">
                {requirementsList.map((req, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-slate-400">
                <span className="text-slate-300 font-semibold block">Need assistance with documentation?</span>
                <span>Contact admissions desk: {SCHOOL_INFO.admissionsEmail}</span>
              </div>

              <button
                onClick={onOpenAdmissionModal}
                className="px-5 py-2.5 bg-sky-500 hover:bg-sky-400 active:bg-sky-600 text-white font-bold rounded-lg text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Open Online Form</span>
              </button>
            </div>
          </div>

          {/* Quick Schedule & Prospectus Card */}
          <div className="lg:col-span-5 bg-sky-50 border border-sky-100 rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700 mb-2">
                <Calendar className="w-4 h-4" />
                <span>Key Admission Dates 2026/27</span>
              </div>
              <h3 className="text-xl font-bold font-display text-sky-950 mb-4">
                Important Evaluation Schedule
              </h3>

              <div className="space-y-3 text-xs text-slate-700">
                <div className="p-3 bg-white rounded-xl border border-sky-200/60 flex items-center justify-between">
                  <span className="font-semibold text-slate-900">Application Opens:</span>
                  <span className="font-mono text-sky-800 font-bold">April 28, 2026</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-sky-200/60 flex items-center justify-between">
                  <span className="font-semibold text-slate-900">1st Entrance Assessment:</span>
                  <span className="font-mono text-sky-800 font-bold">May 10, 2026 (11 AM)</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-sky-200/60 flex items-center justify-between">
                  <span className="font-semibold text-slate-900">2nd Entrance Assessment:</span>
                  <span className="font-mono text-sky-800 font-bold">May 17, 2026 (11 AM)</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-sky-200/60 flex items-center justify-between">
                  <span className="font-semibold text-slate-900">Session Commencement:</span>
                  <span className="font-mono text-emerald-700 font-bold">Jestha 1, 2083 (May 15)</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-sky-200/80">
              <h4 className="text-xs font-bold text-sky-950 uppercase tracking-wide mb-2">
                Official School Prospectus
              </h4>
              <p className="text-xs text-slate-600 mb-4">
                Download the complete informational brochure detailing academic syllabi, code of conduct, and transport routes.
              </p>

              <button
                onClick={handleDownloadProspectus}
                className="w-full py-2.5 px-4 bg-white hover:bg-slate-50 text-sky-800 font-bold text-xs rounded-xl border border-sky-300 shadow-xs flex items-center justify-center gap-2 transition-all"
              >
                <Download className="w-4 h-4 text-sky-600" />
                <span>{downloadSuccess ? 'Prospectus Downloaded (PDF)' : 'Download Prospectus 2026/27'}</span>
              </button>
              {downloadSuccess && (
                <p className="text-[11px] text-emerald-700 font-medium text-center mt-2 animate-fadeIn">
                  Prospectus download package initialized.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Transparent Fee Structure & Interactive Fee Breakdown */}
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            <Calculator className="w-4 h-4" />
            <span>Financial Transparency</span>
            <span aria-hidden="true">·</span>
            <span>Fee Structure</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display mb-8">
            Clear, Predictable Tuition & Facility Fees
          </h3>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 mb-8 bg-white shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 text-slate-800 uppercase tracking-wider text-[11px] font-bold border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-4 sm:px-6">Academic Grade / Level</th>
                  <th className="py-3.5 px-4 sm:px-6">One-Time Admission Fee</th>
                  <th className="py-3.5 px-4 sm:px-6">Monthly Tuition</th>
                  <th className="py-3.5 px-4 sm:px-6">Annual Facility & Lab</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {FEE_STRUCTURE.map((item, idx) => (
                  <tr key={idx} className="hover:bg-sky-50/40 transition-colors">
                    <td className="py-3.5 px-4 sm:px-6 font-semibold text-slate-900">{item.grade}</td>
                    <td className="py-3.5 px-4 sm:px-6 font-mono tabular-nums">{item.admissionFee}</td>
                    <td className="py-3.5 px-4 sm:px-6 font-mono tabular-nums font-bold text-sky-800">{item.monthlyTuition}</td>
                    <td className="py-3.5 px-4 sm:px-6 font-mono tabular-nums">{item.annualFacility}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span>
              * Merit Scholarships available: Up to 100% waiver on tuition for candidates with GPA 3.8+ or national sports representation.
            </span>
            <button
              onClick={onOpenAdmissionModal}
              className="text-sky-700 hover:text-sky-800 font-bold shrink-0 flex items-center gap-1"
            >
              <span>Apply for Scholarship in Online Form</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
