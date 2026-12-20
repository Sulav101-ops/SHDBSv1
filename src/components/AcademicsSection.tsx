import React, { useState } from 'react';
import { BookOpen, Check, Layers, Cpu, Microscope, Sparkles, GraduationCap, ChevronRight } from 'lucide-react';
import { ACADEMIC_LEVELS, FACILITIES } from '../data/schoolData.ts';

export const AcademicsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('pre-primary');
  const selectedLevel = ACADEMIC_LEVELS.find((lvl) => lvl.id === activeTab) || ACADEMIC_LEVELS[0];

  return (
    <section id="academics" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-700 mb-2">
            <span>Academics & Pedagogy</span>
            <span aria-hidden="true">·</span>
            <span>Comprehensive Learning Pathways</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display text-balance">
            Rigorous Curriculum Grounded in Scientific Inquiry
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            From the joyful sensory exploration of our Montessori wing to the analytic depth of our Secondary (SEE) and Higher Secondary (+2) laboratories, our curriculum is carefully sculpted to build lifelong intellectual independence.
          </p>
        </div>

        {/* Grade Level Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8 p-1.5 bg-slate-200/80 rounded-xl max-w-full overflow-x-auto">
          {ACADEMIC_LEVELS.map((level) => {
            const isActive = activeTab === level.id;
            return (
              <button
                key={level.id}
                onClick={() => setActiveTab(level.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-sky-900 shadow-sm font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                {level.name}
              </button>
            );
          })}
        </div>

        {/* Level Details Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm mb-16">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-8 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 bg-sky-100 text-sky-800 rounded-md text-xs font-bold uppercase tracking-wider">
                  {selectedLevel.grades}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  {selectedLevel.ageGroup}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
                {selectedLevel.name}
              </h3>
              <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
                {selectedLevel.description}
              </p>
            </div>

            <div className="shrink-0 bg-slate-50 border border-slate-200/80 rounded-xl p-4 text-xs text-slate-600 flex flex-col gap-1.5 w-full lg:w-72">
              <span className="font-bold text-slate-900 text-xs uppercase tracking-wide">Methodology Highlights</span>
              <span className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-600" /> Continuous Formative Assessment
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-600" /> Bilingual English & Nepali Fluency
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-600" /> Interactive Smart Board Lessons
              </span>
            </div>
          </div>

          {/* Curriculum & Key Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2 mb-4">
                <BookOpen className="w-4 h-4 text-sky-600" />
                <span>Curricular Focus Areas</span>
              </h4>
              <ul className="space-y-3">
                {selectedLevel.curriculum.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>Distinctive Features & Facilities</span>
              </h4>
              <ul className="space-y-3">
                {selectedLevel.keyFeatures.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                    <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Teaching Methodology Section */}
        <div className="mb-20">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            <span>Pedagogical Approach</span>
            <span aria-hidden="true">·</span>
            <span>Teaching Methodology</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display mb-8">
            How Learning Happens at Sagarmatha
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-base mb-4">
                1
              </div>
              <h4 className="font-bold text-slate-900 text-base mb-2">Conceptual Inquiry over Rote</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Rather than memorizing formulas, students unpack the "why" and "how". Concepts in mathematics and sciences are demonstrated through physical experiments and real-life problem solving.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-base mb-4">
                2
              </div>
              <h4 className="font-bold text-slate-900 text-base mb-2">Continuous Assessment (CAS)</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Student development is tracked through classroom participation, laboratory journals, project presentations, and unit quizzes, eliminating high-stress single-exam bottlenecks.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-base mb-4">
                3
              </div>
              <h4 className="font-bold text-slate-900 text-base mb-2">Remedial Clinics & Mentorship</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Every teacher conducts dedicated afternoon remedial sessions to ensure no student lags behind. Talented scholars receive advanced olympiad guidance and competitive training.
              </p>
            </div>
          </div>
        </div>

        {/* Campus Facilities Showcase */}
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            <span>World-Class Infrastructure</span>
            <span aria-hidden="true">·</span>
            <span>Campus Facilities</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display mb-8">
            Purpose-Built Spaces Designed for Discovery
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACILITIES.map((facility) => (
              <div
                key={facility.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md transition-all flex flex-col justify-between"
              >
                {facility.image && (
                  <div className="h-44 w-full overflow-hidden bg-slate-100 relative">
                    <img
                      src={facility.image}
                      alt={facility.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 text-xs font-semibold text-white drop-shadow">
                      {facility.title}
                    </span>
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {!facility.image && (
                      <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-100 text-sky-700 flex items-center justify-center font-bold text-base mb-3">
                        <Microscope className="w-5 h-5" />
                      </div>
                    )}
                    <h4 className="font-bold text-slate-900 text-base mb-2">{facility.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {facility.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-1.5">
                    {facility.specs.map((spec, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] text-slate-500">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
