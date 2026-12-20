import React, { useState, useEffect } from "react";
import { Header, PageId, NAV_ITEMS } from "./components/Header.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { AboutPage } from "./pages/AboutPage.tsx";
import { AcademicsPage } from "./pages/AcademicsPage.tsx";

import { EventsPage } from "./pages/EventsPage.tsx";
import { NoticesPage } from "./pages/NoticesPage.tsx";
import { GalleryPage } from "./pages/GalleryPage.tsx";
import { ContactPage } from "./pages/ContactPage.tsx";
import { Footer } from "./components/Footer.tsx";
import { AdmissionModal } from "./components/AdmissionModal.tsx";
import { GraduationCap, Phone } from "lucide-react";
import { SCHOOL_INFO } from "./data/schoolData.ts";

const PAGE_TITLES: Record<PageId, string> = {
  home: "Sagarmatha Himal Darsan Boarding School | Kathmandu, Nepal",
  about: "About Us | Sagarmatha Himal Darsan Boarding School",
  academics: "Academics & STEAM | Sagarmatha Himal Darsan Boarding School",
  admissions: "Admissions 2026/27 | Sagarmatha Himal Darsan Boarding School",
  events: "Events & Activities | Sagarmatha Himal Darsan Boarding School",
  notices: "News & Notices | Sagarmatha Himal Darsan Boarding School",
  gallery: "Campus Gallery | Sagarmatha Himal Darsan Boarding School",
  contact: "Contact Us | Sagarmatha Himal Darsan Boarding School",
};

function getPageFromPath(pathname: string): PageId {
  const clean = pathname.toLowerCase().replace(/^\//, "").replace(/\/$/, "");
  if (!clean || clean === "home") return "home";
  if (clean === "about" || clean === "about-us") return "about";
  if (clean === "academics" || clean === "curriculum") return "academics";
  if (clean === "admissions" || clean === "admission") return "admissions";
  if (clean === "events" || clean === "activities") return "events";
  if (clean === "notices" || clean === "news" || clean === "circulars")
    return "notices";
  if (clean === "gallery" || clean === "photos") return "gallery";
  if (clean === "contact" || clean === "contact-us") return "contact";
  return "home";
}

function getPathFromPage(page: PageId): string {
  if (page === "home") return "/";
  return `/${page}`;
}

export default function App() {
  const [scrollY, setScrollY] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    if (typeof window !== "undefined") {
      return getPageFromPath(window.location.pathname);
    }
    return "home";
  });
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] =
    useState<boolean>(false);

  // Synchronize document title
  useEffect(() => {
    document.title = PAGE_TITLES[currentPage] || PAGE_TITLES.home;
  }, [currentPage]);

  // Handle browser popstate (Back/Forward navigation)
  useEffect(() => {
    const handlePopState = () => {
      const page = getPageFromPath(window.location.pathname);
      setCurrentPage(page);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Monitor scroll for parallax and header lock
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Navigate to a specific page
  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    const targetPath = getPathFromPage(page);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", targetPath);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-[#048cfb] selection:text-white">
      {/* Sticky Dual-Tier Header (Banner on top, #048cfb nav bar below) */}
      <Header
        scrollY={scrollY}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenAdmissionModal={() => setIsAdmissionModalOpen(true)}
      />

      {/* Multi-Page Route Render */}
      <main className="flex-1">
        {currentPage === "home" && (
          <HomePage
            scrollY={scrollY}
            onNavigate={handleNavigate}
            onOpenAdmissionModal={() => setIsAdmissionModalOpen(true)}
          />
        )}

        {currentPage === "about" && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenAdmissionModal={() => setIsAdmissionModalOpen(true)}
          />
        )}

        {currentPage === "academics" && (
          <AcademicsPage
            onNavigate={handleNavigate}
            onOpenAdmissionModal={() => setIsAdmissionModalOpen(true)}
          />
        )}

        {currentPage === "events" && (
          <EventsPage
            onNavigate={handleNavigate}
            onOpenAdmissionModal={() => setIsAdmissionModalOpen(true)}
          />
        )}

        {currentPage === "notices" && (
          <NoticesPage
            onNavigate={handleNavigate}
            onOpenAdmissionModal={() => setIsAdmissionModalOpen(true)}
          />
        )}

        {currentPage === "gallery" && (
          <GalleryPage
            onNavigate={handleNavigate}
            onOpenAdmissionModal={() => setIsAdmissionModalOpen(true)}
          />
        )}

        {currentPage === "contact" && (
          <ContactPage
            onNavigate={handleNavigate}
            onOpenAdmissionModal={() => setIsAdmissionModalOpen(true)}
          />
        )}
      </main>

      {/* Institutional Footer */}
      <Footer
        onOpenAdmissionModal={() => setIsAdmissionModalOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Interactive Online Admission Application Modal */}
      <AdmissionModal
        isOpen={isAdmissionModalOpen}
        onClose={() => setIsAdmissionModalOpen(false)}
      />

      {/* Floating Quick Action Widget for Mobile & Desktop */}
      {scrollY > 200 && (
        <aside
          aria-label="Quick Admissions and Inquiry Actions"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2"
        >
          <a
            href={`tel:${SCHOOL_INFO.phone}`}
            className="w-11 h-11 bg-white hover:bg-sky-50 text-sky-700 rounded-full shadow-lg border border-slate-200 flex items-center justify-center transition-all hover:scale-105"
            title="Call Admissions Office"
          >
            <Phone className="w-5 h-5 text-sky-600" />
          </a>
          <button
            onClick={() => setIsAdmissionModalOpen(true)}
            className="px-4 py-2.5 bg-[#048cfb] hover:bg-[#0370ca] text-white rounded-full shadow-xl font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all hover:scale-105 cursor-pointer border border-white/20"
          >
            <GraduationCap className="w-4 h-4 text-amber-300" />
            <span className="hidden sm:inline">Apply 2026/27</span>
          </button>
        </aside>
      )}
    </div>
  );
}
