import React from "react";
import { ArrowRight } from "lucide-react";
import { PageId } from "./Header.tsx";

interface PageHeroProps {
  image: string;
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  onNavigate: (page: PageId) => void;
  onOpenAdmissionModal: () => void;
}

export const PageHero: React.FC<PageHeroProps> = ({
  image,
  eyebrow,
  title,
  accent,
  description,
  onNavigate,
  onOpenAdmissionModal,
}) => (
  <section className="relative w-full min-h-[calc(100dvh-80px)] h-[calc(100dvh-80px)] max-h-[820px] flex items-center overflow-hidden bg-slate-950">
    <img
      src={image}
      alt="Sagarmatha Himal Darsan Boarding School"
      loading="eager"
      fetchPriority="high"
      decoding="async"
      className="absolute inset-0 w-full h-full object-cover object-center"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/20" />
    <div className="absolute inset-0 bg-slate-950/10" />
    <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-[0.2em] mb-5">
          <span className="w-8 h-[2px] bg-amber-400" />
          {eyebrow}
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-white">
          {title}
          {accent && <span className="block text-[#048cfb]">{accent}</span>}
        </h1>
        <p className="mt-6 text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-2xl">
          {description}
        </p>
      </div>
    </div>
  </section>
);
