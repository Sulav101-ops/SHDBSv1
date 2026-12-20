import React, { useState } from "react";
import {
  BookOpen,
  Check,
  Layers,
  Cpu,
  Microscope,
  Sparkles,
  GraduationCap,
  ChevronRight,
  Home,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { ACADEMIC_LEVELS, FACILITIES } from "../data/schoolData.ts";
import { PageId } from "../components/Header.tsx";
import STEAM from "../assets/images/Collaborative STEAM Robotics Lab.webp";

interface AcademicsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenAdmissionModal: () => void;
}

export const AcademicsPage: React.FC<AcademicsPageProps> = ({
  onNavigate,
  onOpenAdmissionModal,
}) => {
  const [activeTab, setActiveTab] = useState<string>("pre-primary");
  const selectedLevel =
    ACADEMIC_LEVELS.find((lvl) => lvl.id === activeTab) || ACADEMIC_LEVELS[0];

  return (
    <div className="pt-15 sm:pt-28 bg-white min-h-screen">
      <div className="bg-white">
        {/* 1. Page Header & Breadcrumbs */}
        <section className="relative w-full h-[calc(100dvh-80px)] flex items-center overflow-hidden bg-slate-950">
          {/* Background Image */}
          <img
            loading="eager"
            fetchPriority="high"
            decoding="async"
            src={STEAM}
            alt="Students exploring STEAM and robotics at Sagarmatha Himal Darsan Boarding School"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/20" />

          {/* Additional Overlay */}
          <div className="absolute inset-0 bg-slate-950/10" />

          {/* Text Content */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-[0.2em] mb-5">
                <span className="w-8 h-[2px] bg-amber-400" />
                Comprehensive Curriculum · Nursery to Grade 10
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-6xl font-black font-display tracking-tight text-white leading-tight">
                Academic Excellence &
                <span className="block text-[#048cfb]">STEAM</span>
              </h1>

              <p className="mt-4 lg:mt-5 text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-2xl">
                Explore our rigorous learning pathways, innovative STEAM
                laboratories, continuous assessment framework, and 100% SEE
                distinction academic track.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* 2. Grade Level Tabbed Curriculum */}
      <section className="py-16 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-bold uppercase tracking-wider text-[#048cfb]">
              Learning Pathways
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display mt-1">
              Select an Academic Stage
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Browse syllabus, age criteria, teaching methodology, and learning
              outcomes for each tier.
            </p>
          </div>

          {/* Level Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-8 p-1.5 bg-white rounded-xl border border-slate-200 shadow-xs">
            {ACADEMIC_LEVELS.map((level) => {
              const isActive = activeTab === level.id;
              return (
                <button
                  key={level.id}
                  onClick={() => setActiveTab(level.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-sky-900 text-white shadow-sm font-bold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {level.name}
                </button>
              );
            })}
          </div>

          {/* Active Level Detail Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm mb-16">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-8 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 bg-sky-50 text-sky-800 border border-sky-100 rounded-md text-xs font-bold uppercase tracking-wider">
                    {selectedLevel.grades}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    Age Group: {selectedLevel.ageGroup}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
                  {selectedLevel.name}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                  {selectedLevel.description}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 shrink-0 text-center sm:text-left">
                <div className="text-[11px] font-bold text-slate-700 uppercase tracking-widest">
                  Enrollment Status
                </div>
                <div className="text-sm font-black text-emerald-600 mt-1 flex items-center gap-1.5 justify-center sm:justify-start">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>2026/27 Admissions Open</span>
                </div>
                <button
                  onClick={onOpenAdmissionModal}
                  className="mt-3 w-full px-4 py-2 bg-[#048cfb] hover:bg-[#0370ca] text-white text-xs font-bold rounded-lg transition-all cursor-pointer shadow-sm"
                >
                  Apply for this Level
                </button>
              </div>
            </div>

            {/* Curriculum Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-sky-600" />
                  <span>Core Academic Subjects</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedLevel.curriculum.map((subj, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-slate-50 border border-slate-100 text-xs font-medium text-slate-700 flex items-center gap-2"
                    >
                      <Check className="w-3.5 h-3.5 text-[#048cfb] shrink-0" />
                      <span>{subj}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Pedagogical Highlights & Focus</span>
                </h4>
                <ul className="space-y-3">
                  {selectedLevel.keyFeatures.map((h, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-xs sm:text-sm text-slate-600"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Modern STEAM & Campus Learning Facilities */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              STEAM & Educational Facilities
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Equipped with modern laboratories, interactive smart screens, and
              rich literary resources.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FACILITIES.map((facility) => (
              <div
                key={facility.id}
                className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:border-[#048cfb] hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-16/9 w-full bg-slate-200 overflow-hidden relative">
                    {facility.image ? (
                      <img
                        src={facility.image}
                        alt={facility.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full bg-sky-950 flex items-center justify-center text-white/70 text-xs font-mono">
                        Sagarmatha Campus Facility
                      </div>
                    )}
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-slate-900/80 backdrop-blur-md rounded-md text-[11px] font-bold text-white border border-white/20">
                      Campus Wing
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-base font-bold text-slate-900">
                      {facility.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      {facility.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {facility.specs.map((f, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-medium text-slate-700"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Assessment & Evaluation Policy */}
      <section className="py-16 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#048cfb]">
                Continuous Evaluation
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
                Holistic Grading & Assessment Framework
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We believe that exams should never be a source of fear.
                Sagarmatha Himal Darsan implements Continuous Assessment System
                (CAS), evaluating students not solely on terminal written exams,
                but on project work, classroom participation, practical lab
                reports, ethical conduct, and oral presentations.
              </p>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-600 font-medium">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>
                    Four Terminal Examinations with comprehensive parent-teacher
                    conferences
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>
                    Weekly formative assessments & diagnostic feedback loops
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                  <span>
                    Rigorous SEE preparatory pre-board examinations with
                    personalized tutoring
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6 bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-slate-900">
                National SEE Distinction Track
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Over the past decade, 100% of our Secondary Education
                Examination (SEE) candidates have secured First Division and
                Distinction, with numerous students ranking amongst the highest
                valley achievers in Science and Mathematics.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-center">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80">
                  <div className="text-2xl font-black text-sky-900 font-display">
                    100%
                  </div>
                  <div className="text-xs font-bold text-slate-600 mt-1">
                    SEE Pass Rate
                  </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80">
                  <div className="text-2xl font-black text-[#048cfb] font-display">
                    GPA 3.6+
                  </div>
                  <div className="text-xs font-bold text-slate-600 mt-1">
                    Average Batch GPA
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
