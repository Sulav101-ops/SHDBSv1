import React, { useState } from 'react';
import { Target, Compass, Heart, History, Users, Award, CheckCircle2, Quote, Sparkles } from 'lucide-react';
import { SCHOOL_INFO, LEADERSHIP_TEAM } from '../data/schoolData.ts';

export const AboutSection: React.FC = () => {
  const [selectedLeader, setSelectedLeader] = useState<number | null>(null);

  const coreValues = [
    {
      title: 'Integrity & Moral Rectitude',
      desc: 'Instilling unflinching honesty, ethical responsibility, and civic duty in every student from early childhood.',
    },
    {
      title: 'Himalayan Resilience & Grit',
      desc: 'Inspired by the majestic Sagarmatha (Mt. Everest), cultivating determination to persevere through academic and life challenges.',
    },
    {
      title: 'Intellectual Curiosity',
      desc: 'Fostering inquiry-led learning that questions constructively, researches thoroughly, and experiments fearlessly.',
    },
    {
      title: 'Compassion & Inclusivity',
      desc: 'Embracing diversity across all communities, cultivating empathy, mutual respect, and community service.',
    },
  ];

  const milestones = [
    { year: '1998 (2055 B.S.)', title: 'Humble Inception', desc: 'Established with 4 classrooms and 60 enthusiastic students aiming to bring quality English medium education.' },
    { year: '2006 (2063 B.S.)', title: 'First SEE / SLC Batch', desc: 'Achieved 100% first division pass rate in national board examinations, setting a benchmark for academic rigor.' },
    { year: '2014 (2071 B.S.)', title: 'Campus Expansion', desc: 'Constructed the signature columned academic courtyard, dedicated science laboratories, and ICT center.' },
    { year: '2020 (2077 B.S.)', title: 'Digital Smart Integration', desc: 'Equipped interactive multimedia classrooms, high-speed fiber labs, and continuous student assessment portals.' },
    { year: 'Present Day', title: '+2 Wing & STEM Academy', desc: 'Now educating over 1,200 students from Nursery to Grade 12 with celebrated regional alumni in medicine, engineering, and enterprise.' },
  ];

  return (
    <section id="about" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-700 mb-2">
            <span>About Us</span>
            <span aria-hidden="true">·</span>
            <span>Estd. {SCHOOL_INFO.establishedYear} A.D.</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display text-balance">
            Nurturing Tomorrow's Visionaries in the Lap of Sagarmatha
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Sagarmatha Himal Darsan Boarding School was founded on the conviction that every child possesses infinite potential. Combining Nepalese cultural grounding with progressive 21st-century academic rigor, our campus provides an inspiring sanctuary for intellectual, physical, and moral elevation.
          </p>
        </div>

        {/* Vision & Mission Split Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-sky-50/70 border border-sky-100 rounded-2xl p-7 relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-sky-600 text-white flex items-center justify-center mb-5 shadow-sm">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-sky-950 font-display mb-3">
              Our Vision
            </h3>
            <p className="text-slate-700 leading-relaxed text-sm">
              To be an internationally recognized center of holistic schooling that empowers young individuals to become compassionate scholars, ethical thinkers, and visionary global leaders committed to societal progress and environmental sustainability.
            </p>
            <div className="mt-5 pt-4 border-t border-sky-200/60 flex items-center gap-2 text-xs font-semibold text-sky-800">
              <CheckCircle2 className="w-4 h-4 text-sky-600" />
              <span>Academic Distinction · Cultural Rootedness · Global Competence</span>
            </div>
          </div>

          <div className="bg-amber-50/60 border border-amber-100 rounded-2xl p-7 relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-amber-600 text-white flex items-center justify-center mb-5 shadow-sm">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-amber-950 font-display mb-3">
              Our Mission
            </h3>
            <p className="text-slate-700 leading-relaxed text-sm">
              To provide child-centered, experiential learning guided by dedicated educators, fostering scientific curiosity, critical analysis, athletic grit, and character building in a safe, technologically enriched learning ecosystem.
            </p>
            <div className="mt-5 pt-4 border-t border-amber-200/60 flex items-center gap-2 text-xs font-semibold text-amber-800">
              <CheckCircle2 className="w-4 h-4 text-amber-600" />
              <span>Individual Mentorship · Creative Exploration · Character First</span>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            <span>Guiding Principles</span>
            <span aria-hidden="true">·</span>
            <span>Core Values</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 font-display mb-8">
            The Pillars of Our School Ethos
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => (
              <div key={idx} className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:shadow-md transition-all">
                <div className="text-xs font-mono font-bold text-sky-600 mb-2">0{idx + 1}.</div>
                <h4 className="font-bold text-slate-900 text-base mb-2">{val.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Historical Milestones */}
        <div className="mb-20 bg-slate-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-400 mb-2">
            <History className="w-4 h-4" />
            <span>Our Journey</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold font-display mb-8 text-white">
            Quarter of a Century of Educational Excellence
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {milestones.map((m, idx) => (
              <div key={idx} className="border-t border-sky-400/30 pt-4 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono font-bold text-amber-400 block mb-1">
                    {m.year}
                  </span>
                  <h4 className="font-bold text-sm text-slate-100 mb-2">{m.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Management & Leadership */}
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-700 mb-2">
            <Users className="w-4 h-4" />
            <span>School Leadership</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display mb-8">
            Messages from Management & Principal Desk
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {LEADERSHIP_TEAM.map((leader, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-sky-300 transition-all hover:shadow-sm"
              >
                <div>
                  <div className="w-12 h-12 rounded-full bg-sky-100 text-sky-800 flex items-center justify-center font-bold text-lg font-display mb-4">
                    {leader.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">{leader.name}</h4>
                  <p className="text-xs font-semibold text-sky-700 mb-1">{leader.role}</p>
                  <p className="text-[11px] text-slate-500 mb-4">{leader.qualification}</p>

                  <div className="relative pt-2 border-t border-slate-200">
                    <Quote className="w-5 h-5 text-sky-300 absolute top-2 left-0 -translate-y-2 opacity-50" />
                    <p className="text-xs text-slate-600 italic leading-relaxed pt-3 pl-2">
                      "{leader.message}"
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                  <span>Sagarmatha Leadership</span>
                  <span className="text-sky-600 font-medium">Official Profile</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
