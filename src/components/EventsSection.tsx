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
} from "lucide-react";
import { EVENTS } from "../data/schoolData.ts";

export const EventsSection: React.FC = () => {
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

  return (
    <section
      id="events"
      className="py-20 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Sections Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-700 mb-2">
            <span>Life at Sagarmatha</span>
            <span aria-hidden="true">·</span>
            <span>Events & Activities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display text-balance">
            Vibrant Sports, Competitions & Celebrations
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Education transcends textbooks. Our vibrant spectrum of athletic
            competitions, Himalayan cultural festivals, science Olympiads, and
            student-run clubs nurture confidence, resilience, and lifelong
            camaraderie.
          </p>
        </div>

        {/* Filter Controls (Allowed functional button tabs) */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-200/80 rounded-xl mb-10 w-fit overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                filter === cat
                  ? "bg-white text-sky-900 shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {filteredEvents.map((evt) => (
            <div
              key={evt.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md transition-all flex flex-col justify-between"
            >
              {evt.image && (
                <div className="h-52 w-full overflow-hidden bg-slate-100 relative">
                  <img
                    src={evt.image}
                    alt={evt.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <span className="absolute top-4 left-4 px-2.5 py-1 bg-sky-600/90 backdrop-blur-md text-white text-[11px] font-bold uppercase tracking-wider rounded-md">
                    {evt.category}
                  </span>
                  <span className="absolute bottom-3 left-4 text-xs font-medium text-white/90 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-sky-300" />
                    <span>{evt.date}</span>
                  </span>
                </div>
              )}

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  {!evt.image && (
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
                        {evt.category}
                      </span>
                      <span className="text-xs text-slate-500">{evt.date}</span>
                    </div>
                  )}

                  <h3 className="text-xl font-bold text-slate-900 font-display mb-2">
                    {evt.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {evt.description}
                  </p>

                  <div className="space-y-1.5 pt-3 border-t border-slate-100">
                    <span className="text-xs font-bold text-slate-900 block mb-1">
                      Key Event Features:
                    </span>
                    {evt.highlights.map((h, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-xs text-slate-600"
                      >
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />{" "}
                    {evt.location}
                  </span>
                  <span className="font-mono text-sky-700 font-medium">
                    {evt.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Extra-Curricular Clubs & Co-Curricular Architecture */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-sm">
          <div className="max-w-2xl mb-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-700 mb-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Clubs & Extra-Curricular Activities (ECA)</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
              Where Talents Find Their Voice
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Every student is encouraged to participate in at least one club,
              fostering lifelong leadership skills and self-expression.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecaClubs.map((club, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl border border-slate-200/90 bg-slate-50/70 hover:bg-sky-50/40 hover:border-sky-300 transition-all"
              >
                <div className="text-xs font-mono font-bold text-sky-600 mb-1">
                  ECA · 0{idx + 1}
                </div>
                <h4 className="font-bold text-slate-900 text-base mb-1.5">
                  {club.name}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {club.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
