import Cleanup from "../assets/images/Sunny Schoolyard with Students and Bus.webp";
import React, { useState, useEffect } from "react";
import {
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  Tag,
  Calendar,
  ChevronRight as BreadcrumbArrow,
  Home,
} from "lucide-react";
import { GALLERY_ITEMS } from "../data/schoolData.ts";
import { GalleryItem } from "../types/index.ts";
import { PageId } from "../components/Header.tsx";

import { PageHero } from "../components/PageHero.tsx";

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
  onOpenAdmissionModal: () => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({
  onNavigate,
  onOpenAdmissionModal,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(
    null,
  );

  const categories = [
    "All",
    "Campus",
    "Science & Labs",
    "Sports",
    "Cultural",
    "Classrooms",
  ];

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const openLightbox = (item: GalleryItem) => {
    const idx = GALLERY_ITEMS.findIndex((i) => i.id === item.id);
    setActiveLightboxIndex(idx);
  };

  const nextLightbox = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex + 1) % GALLERY_ITEMS.length);
    }
  };

  const prevLightbox = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex(
        (activeLightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
      );
    }
  };

  const currentLightboxItem =
    activeLightboxIndex !== null ? GALLERY_ITEMS[activeLightboxIndex] : null;

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeLightboxIndex === null) return;
      if (e.key === "Escape") setActiveLightboxIndex(null);
      if (e.key === "ArrowRight") nextLightbox();
      if (e.key === "ArrowLeft") prevLightbox();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeLightboxIndex]);

  return (
    <div className="pt-10 sm:pt-28 bg-slate-50 min-h-screen">
      {/* 1. Page Header & Breadcrumbs */}
      <PageHero
        image={Cleanup}
        eyebrow="Campus Photography · Student Life"
        title="A Glimpse of"
        accent="Our School"
        description="Explore moments from our campus, classrooms, science activities, sports events, and cultural celebrations."
        onNavigate={onNavigate}
        onOpenAdmissionModal={onOpenAdmissionModal}
      />

      {/* 2. Category Filters & Photo Grid */}
      <section className="py-12 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-white rounded-xl mb-10 w-fit overflow-x-auto border border-slate-200 shadow-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  activeCategory === cat
                    ? "bg-sky-900 text-white shadow-xs font-bold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => openLightbox(item)}
                className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:border-[#048cfb] hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="relative aspect-4/3 w-full bg-slate-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 bg-slate-900/80 backdrop-blur-md rounded-md text-[11px] font-bold text-white border border-white/20">
                    {item.category}
                  </div>
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-900/80 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4 text-white" />
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#048cfb] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                    {item.caption}
                  </p>
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span>{item.date || "Campus Archive"}</span>
                    <span className="text-[#048cfb] font-bold group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                      <span>Enlarge</span>
                      <span>→</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Fullscreen Lightbox Modal */}
      {currentLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
          onClick={() => setActiveLightboxIndex(null)}
        >
          {/* Lightbox Header */}
          <div
            className="flex items-center justify-between text-white pb-4 max-w-7xl mx-auto w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="text-xs font-mono text-sky-400 font-bold uppercase tracking-wider">
                {currentLightboxItem.category} · Photo{" "}
                {activeLightboxIndex! + 1} of {GALLERY_ITEMS.length}
              </div>
              <h3 className="text-lg sm:text-xl font-bold mt-0.5">
                {currentLightboxItem.title}
              </h3>
            </div>
            <button
              onClick={() => setActiveLightboxIndex(null)}
              className="p-2 text-white/70 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Lightbox Center with Large Photo & Nav Arrows */}
          <div
            className="relative flex-1 flex items-center justify-center max-w-6xl mx-auto w-full my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={prevLightbox}
              className="absolute left-2 sm:left-4 z-10 p-3 rounded-full bg-black/60 text-white hover:bg-black/80 transition-all hover:scale-105 cursor-pointer"
              title="Previous Photo (Left Arrow)"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={currentLightboxItem.image}
              alt={currentLightboxItem.title}
              className="max-h-[75vh] max-w-full object-contain rounded-xl shadow-2xl"
              referrerPolicy="no-referrer"
            />

            <button
              onClick={nextLightbox}
              className="absolute right-2 sm:right-4 z-10 p-3 rounded-full bg-black/60 text-white hover:bg-black/80 transition-all hover:scale-105 cursor-pointer"
              title="Next Photo (Right Arrow)"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Lightbox Footer Caption */}
          <div
            className="max-w-4xl mx-auto w-full text-center text-xs sm:text-sm text-slate-300 pt-3"
            onClick={(e) => e.stopPropagation()}
          >
            <p>{currentLightboxItem.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
};
