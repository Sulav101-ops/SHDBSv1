import React from "react";
import { ChevronDown, Sparkles, MapPin } from "lucide-react";
import { QUICK_STATS, SCHOOL_INFO } from "../data/schoolData.ts";
import { CloudSkyLayer } from "./CloudSkyLayer.tsx";
import { GraduationCap, Phone } from "lucide-react";
import HERO_IMAGE from "../assets/images/73632707-1698-46a1-bcb2-8057f0cfa4a0_90eec765.png";

interface HeroSectionProps {
  scrollY: number;
  onOpenAdmissionModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ scrollY }) => {
  const scrollToAbout = () => {
    const el = document.getElementById("about");
    if (el) {
      const yOffset = -110;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  // Parallax for desktop with gentle slight zoom
  const imageTranslateY = scrollY * 0.28;
  const imageScale = 1.04 + Math.min(scrollY * 0.00015, 0.04);

  return (
    <section
      id="home"
      className="relative flex flex-col justify-between overflow-hidden bg-slate-950 pt-[74px] sm:pt-0 sm:min-h-screen"
    >
      {/* =========================================================================
          1. MOBILE MODE (screen < sm): Full school photo fits the device width
          Aspect ratio exactly 2087:753 so 100% of the school is visible without cropping
          ========================================================================= */}
      <div className="sm:hidden flex flex-col w-full bg-slate-950">
        {/* Ambient Top Badges for Mobile */}
        <div className="hidden lg:block pt-2 px-3 pb-2 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-900/90 rounded-full border border-white/20 text-white text-[11px] font-medium shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Admisssions 2026/27 Open</span>
          </div>

          <div className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-900/90 rounded-full border border-white/20 text-white/90 text-[11px] font-mono">
            <MapPin className="w-3 h-3 text-amber-400" />
            <span>Sundar Haraicha, Nepal</span>
          </div>
        </div>

        {/* Full School Image Container - Exactly 2087:753 aspect ratio, full school seen */}
        <div className="relative w-full h-[48vh] min-h-[320px] max-h-[500px] overflow-hidden bg-slate-950 shadow-md">
          <img
            src={HERO_IMAGE}
            alt="Sagarmatha Himal Darsan Boarding School Campus Courtyard"
            className="absolute inset-0 w-full h-full object-cover object-center filter saturate-[1.04] contrast-[1.02]"
            referrerPolicy="no-referrer"
          />

          {/* Realistic slow drifting Himalayan clouds over the sky region */}
          <CloudSkyLayer />

          {/* Subtle bottom edge shadow */}
          <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-slate-950/50 to-transparent pointer-events-none" />
        </div>
        {/* Mobile Motto & Scroll Button Bar */}
        <div className="hidden lg:block py-3 px-3 bg-slate-900/95 border-b border-white/10 flex flex-col items-center gap-2 text-center">
          <p className="text-[11px] text-slate-300 font-medium leading-relaxed max-w-sm">
            {SCHOOL_INFO.motto}
          </p>

          <button
            onClick={scrollToAbout}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 border border-white/20 text-white text-[11px] font-semibold transition-all cursor-pointer"
          >
            <span>Explore School</span>
            <ChevronDown className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
          </button>
        </div>
      </div>

      {/* =========================================================================
          2. DESKTOP / TABLET MODE (screen >= sm): Cinematic Parallax Viewport
          ========================================================================= */}
      <div className="hidden sm:block absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 w-full h-[120%] -top-[10%] will-change-transform transition-transform duration-75 ease-out"
          style={{
            transform: `translate3d(0, ${imageTranslateY}px, 0) scale(${imageScale})`,
          }}
        >
          <img
            src={HERO_IMAGE}
            alt="Sagarmatha Himal Darsan Boarding School Campus Courtyard"
            className="w-full h-full object-cover object-center filter saturate-[1.03] contrast-[1.02]"
            referrerPolicy="no-referrer"
          />

          {/* Minimal crystal-clear gradient: gentle bottom grounding leaving sky and mountains clear */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent pointer-events-none" />

          {/* Realistic slow drifting Himalayan clouds over the sky region */}
          <CloudSkyLayer />
        </div>
      </div>

      {/* Desktop Top Ambient Badges */}
      <div className="hidden sm:block relative z-10 pt-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 px-3 py-1 bg-slate-900/70 backdrop-blur-md rounded-full border border-white/20 text-white text-xs font-medium">
            <Phone className="w-4 h-4 text-green-600 animate-pulse" />
            <span>9842259828</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900/70 backdrop-blur-md rounded-full border border-white/20 text-white/90 text-xs font-mono">
            <span>Belgachi-3, Sundar Haraicha, Nepal</span>
          </div>
        </div>
      </div>

      {/* Desktop Central Viewport Scroll Prompt */}
      <div className="hidden sm:flex relative z-10 flex-1 flex-col items-center justify-end pb-8 px-4 text-center">
        <button
          onClick={scrollToAbout}
          className="group inline-flex flex-col items-center gap-1.5 px-5 py-2.5 rounded-full bg-slate-900/80 hover:bg-slate-900 backdrop-blur-md border border-white/25 text-white text-xs font-semibold shadow-xl transition-all cursor-pointer hover:scale-105 active:scale-95"
        >
          <span className="tracking-wide">Scroll down to explore school</span>
          <ChevronDown className="w-4 h-4 text-amber-400 animate-bounce group-hover:text-white" />
        </button>
      </div>

      {/* =========================================================================
          3. Quick Statistics Strip in #048cfb (Matching Navbar Blue)
          Optimized for both Mobile Grid (2 columns) and Desktop Grid (6 columns)
          ========================================================================= */}
      <div className="relative z-10 bg-[#048cfb] text-white py-3.5 sm:py-4 px-3 sm:px-6 shadow-2xl border-t border-white/20">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-4">
          {QUICK_STATS.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white/10 sm:bg-transparent rounded-xl sm:rounded-none p-2.5 sm:p-0 sm:border-l sm:border-white/20 sm:first:border-l-0 sm:pl-3 sm:first:pl-0 border border-white/10 sm:border-0"
            >
              <div className="text-lg sm:text-2xl font-black text-white font-display tabular-nums tracking-tight flex items-baseline gap-1">
                <span>{stat.value}</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-white leading-tight mt-0.5">
                {stat.label}
              </div>
              <div className="text-[10px] sm:text-[11px] text-sky-100 font-medium leading-tight mt-0.5">
                {stat.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
