import React, { useState } from "react";
import {
  Trophy,
  Calendar,
  MapPin,
  Sparkles,
  Music,
  Dumbbell,
  Flag,
  Users,
  Check,
  ChevronRight,
  Home,
  Award,
} from "lucide-react";
import { CULTURAL_IMAGE, EVENTS } from "../data/schoolData.ts";
import { PageId } from "../components/Header.tsx";

import { PageHero } from "../components/PageHero.tsx";

interface EventsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenAdmissionModal: () => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({
  onNavigate,
  onOpenAdmissionModal,
}) => {
  const [filter, setFilter] = useState<string>("All");
  const categories = ["All", "Sports", "Cultural", "Academic", "Competition"];

  const filteredEvents =
    filter === "All" ? EVENTS : EVENTS.filter((e) => e.category === filter);

  const ecaClubs = [
    {
      name: "Nepal Scouts Troop #24",
      desc: "Outdoor survival, campcraft, community discipline & leadership drills.",
    },
    {
      name: "Junior Red Cross Circle",
      desc: "First-aid training, emergency readiness, blood donation advocacy & health camps.",
    },
    {
      name: "Robotics & Coding Guild",
      desc: "Hands-on micro-controller programming, electronics, and logic challenges.",
    },
    {
      name: "Literary & Debating Society",
      desc: "Bilingual English and Nepali elocution, extempore, and MUN simulations.",
    },
    {
      name: "Music & Himalayan Folk Arts",
      desc: "Traditional instruments (Madal, Flute, Sarangi) and contemporary choral vocals.",
    },
    {
      name: "Eco Club & Green Volunteers",
      desc: "Organic rooftop kitchen garden, clean valley drives & biodiversity monitoring.",
    },
  ];

  const houseSystem = [
    {
      name: "Sagarmatha House (Red)",
      symbol: "Everest",
      motto: "Peak of Courage & Perseverance",
    },
    {
      name: "Kanchenjunga House (Blue)",
      symbol: "Five Treasures",
      motto: "Wisdom & Steadfast Character",
    },
    {
      name: "Lhotse House (Yellow)",
      symbol: "Golden Ridge",
      motto: "Honor, Energy & Dedication",
    },
    {
      name: "Makalu House (Green)",
      symbol: "Great Black Peak",
      motto: "Harmony, Strength & Unity",
    },
  ];

  return (
    <div className="pt-10 sm:pt-28 bg-slate-50 min-h-screen">
      {/* 1. Page Header & Breadcrumbs */}
      <PageHero
        image={CULTURAL_IMAGE}
        eyebrow="Student Life · Sports, Arts & Competitions"
        title="Learning Beyond the"
        accent="Classroom"
        description="Discover the sports, cultural celebrations, clubs, and co-curricular activities that help our students grow with confidence."
        onNavigate={onNavigate}
        onOpenAdmissionModal={onOpenAdmissionModal}
      />

      {/* 2. Events Filter & Grid */}
      <section className="py-16 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#048cfb]">
                Annual Calendar
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display mt-1">
                Featured School Events
              </h2>
            </div>

            {/* Filter Buttons */}
            <div className="flex items-center gap-1.5 p-1 bg-white rounded-xl overflow-x-auto border border-slate-200 shadow-xs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    filter === cat
                      ? "bg-sky-900 text-white shadow-xs font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {filteredEvents.map((evt) => (
              <div
                key={evt.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:border-[#048cfb] hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-16/9 w-full bg-slate-100 overflow-hidden relative">
                    {evt.image ? (
                      <img
                        src={evt.image}
                        alt={evt.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full bg-sky-950 flex items-center justify-center text-white/70 text-xs font-mono">
                        Sagarmatha School Event
                      </div>
                    )}
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-slate-900/80 backdrop-blur-md rounded-md text-[11px] font-bold text-white border border-white/20">
                      {evt.category}
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 space-y-3">
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <div className="flex items-center gap-1 font-semibold text-[#048cfb]">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{evt.date}</span>
                      </div>
                      <span>·</span>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-500" />
                        <span>{evt.location}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 font-display">
                      {evt.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {evt.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-sky-600" />
                    <span>
                      Time: <strong>{evt.time}</strong>
                    </span>
                  </div>
                  <span className="font-semibold text-sky-900 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                    Annual Tradition
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Co-Curricular Student Clubs */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              Student Clubs & Leadership Guilds
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Every student from Grade 4 upward actively participates in at
              least one registered activity club.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecaClubs.map((club, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-[#048cfb] transition-all"
              >
                <div className="w-9 h-9 rounded-xl bg-sky-950 text-amber-400 flex items-center justify-center font-bold text-xs font-display mb-4 border border-white/20">
                  0{idx + 1}
                </div>
                <h4 className="text-base font-bold text-slate-900 mb-1.5">
                  {club.name}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {club.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. The Four Himalayan Houses */}
      <section className="py-16 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-bold uppercase tracking-wider text-[#048cfb]">
              Camaraderie & Competition
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display mt-1">
              The Four Himalayan Houses
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Fostering healthy teamwork, sportsmanship, and inter-house rivalry
              across academics, sports, and cultural arts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {houseSystem.map((house, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center text-slate-700 mb-4 border border-sky-100">
                  <Flag className="w-5 h-5 text-sky-600" />
                </div>
                <h4 className="text-base font-bold text-slate-900">
                  {house.name}
                </h4>
                <div className="text-xs font-semibold text-sky-700 mt-0.5">
                  Symbol: {house.symbol}
                </div>
                <p className="text-xs text-slate-600 mt-2 italic leading-relaxed">
                  &ldquo;{house.motto}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Navigation CTA */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
            Want to see photos of past events?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-lg mx-auto">
            Browse our full campus photo gallery or check recent circulars and
            holiday notices.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onNavigate("gallery")}
              className="px-6 py-3 bg-[#048cfb] hover:bg-[#0370ca] text-white font-bold rounded-lg text-xs sm:text-sm transition-all cursor-pointer shadow-md"
            >
              Open Photo Gallery
            </button>
            <button
              onClick={() => onNavigate("notices")}
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-lg text-xs sm:text-sm transition-all cursor-pointer border border-slate-200"
            >
              View Official Notices
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
