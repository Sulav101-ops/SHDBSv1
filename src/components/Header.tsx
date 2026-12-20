import React, { useState } from "react";
import {
  Menu,
  X,
  Home,
  Info,
  BookOpen,
  GraduationCap,
  Calendar,
  Bell,
  Image as ImageIcon,
  Phone,
  Mail,
  ChevronRight,
} from "lucide-react";
import { SCHOOL_INFO } from "../data/schoolData.ts";

export type PageId =
  | "home"
  | "about"
  | "academics"
  | "admissions"
  | "events"
  | "notices"
  | "gallery"
  | "contact";

export interface NavItem {
  id: PageId;
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", path: "/", icon: Home },
  { id: "about", label: "About Us", path: "/about", icon: Info },
  { id: "academics", label: "Academics", path: "/academics", icon: BookOpen },

  {
    id: "events",
    label: "Events & Activities",
    path: "/events",
    icon: Calendar,
  },
  { id: "notices", label: "News & Notices", path: "/notices", icon: Bell },
  { id: "gallery", label: "Gallery", path: "/gallery", icon: ImageIcon },
  { id: "contact", label: "Contact Us", path: "/contact", icon: Phone },
];

interface HeaderProps {
  scrollY: number;
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenAdmissionModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  scrollY,
  currentPage,
  onNavigate,
  onOpenAdmissionModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // On desktop, on Home page the header appears when scrolling past hero brand (~180px);
  // On mobile (< md), header is always visible so the burger menu is readily accessible.
  const isDesktopVisible = currentPage !== "home" || scrollY >= 180;

  const handleItemClick = (pageId: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentItem = NAV_ITEMS.find((item) => item.id === currentPage);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out shadow-md ${
          isDesktopVisible
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-0 opacity-100 pointer-events-auto md:-translate-y-full md:opacity-0 md:pointer-events-none"
        }`}
      >
        {/* Top Tier: Official School Banner */}
        <div className="w-full bg-white border-b border-slate-200/90 shadow-2xs px-3 py-1 sm:py-1.5 flex items-center justify-center">
          <div className="max-w-7xl w-full flex items-center justify-between sm:justify-center">
            <button
              onClick={() => handleItemClick("home")}
              className="cursor-pointer focus:outline-none transition-transform hover:scale-[1.01] flex items-center"
              title="Sagarmatha Himal Darsan Boarding School - Return to Home"
            >
              <img
                src="/assets/aistudio/Sagarmatha_Himal_Darsan_School_Banner_tight.png"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                alt="Sagarmatha Himal Darsan Boarding School"
                className="h-7 sm:h-9 md:h-12 lg:h-13 w-auto max-w-full object-contain"
              />
              {/* Mobile-only Quick Call icon on the banner line */}
            </button>
          </div>
        </div>

        {/* Bottom Tier: #048cfb Navigation Bar */}
        <div className="w-full bg-[#048cfb] border-b border-[#0370ca] shadow-sm px-3 sm:px-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between h-10 sm:h-11 md:h-12">
            {/* 1. Mobile View: Current Page Title + Burger Menu Button */}
            <div className="flex md:hidden items-center justify-between w-full">
              <div className="flex items-center gap-1.5 text-white font-bold text-xs uppercase tracking-wide truncate pr-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                <span className="truncate">{currentItem?.label || "Menu"}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {onOpenAdmissionModal && (
                  <button className="px-2.5 py-1 hover:bg-amber-300 active:scale-95 text-slate-950 font-extrabold text-[11px] rounded-md shadow-xs transition-all flex items-center gap-1 cursor-pointer">
                    <div className="flex items-center gap-2 shrink-0">
                      <Phone className="w-4 h-4 text-white" />{" "}
                      <span className="text-white">9842259828</span>
                    </div>
                  </button>
                )}

                {/* Burger Menu Toggle Button */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-label={
                    mobileMenuOpen
                      ? "Close Navigation Menu"
                      : "Open Navigation Menu"
                  }
                  aria-expanded={mobileMenuOpen}
                  className="px-2.5 py-1 rounded-md bg-white/15 hover:bg-white/25 active:bg-white/30 text-white transition-all cursor-pointer flex items-center gap-1.5 border border-white/20"
                >
                  {mobileMenuOpen ? (
                    <X className="w-4 h-4 text-amber-300" />
                  ) : (
                    <Menu className="w-4 h-4 text-white" />
                  )}
                  <span className="text-xs font-bold uppercase tracking-wider">
                    {mobileMenuOpen ? "Close" : "Menu"}
                  </span>
                </button>
              </div>
            </div>

            {/* 2. Desktop View: Horizontal Navbar with all 8 items */}
            <nav className="hidden md:flex items-center justify-center gap-1 sm:gap-2 overflow-x-auto py-1 scrollbar-none w-full">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item.id)}
                    className={`px-3 py-1.5 text-xs sm:text-[13px] font-semibold rounded-md transition-all whitespace-nowrap cursor-pointer ${
                      isActive
                        ? "bg-white text-[#048cfb] font-bold shadow-xs border-b-2 border-amber-400"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Mobile Navigation Drawer / Burger Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900/98 backdrop-blur-xl border-b border-slate-700 shadow-2xl animate-fadeIn max-h-[calc(100vh-100px)] overflow-y-auto">
            <div className="p-4 space-y-2 max-w-lg mx-auto">
              <div className="flex items-center justify-between px-3 pb-2 border-b border-slate-800">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  School Pages & Navigation
                </span>
                <span className="text-[11px] text-slate-400">Tap to visit</span>
              </div>

              <div className="grid grid-cols-1 gap-1 pt-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = currentPage === item.id;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleItemClick(item.id)}
                      className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#048cfb] text-white shadow-md font-bold"
                          : "text-slate-200 hover:bg-white/10 hover:text-white active:bg-white/15"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon
                          className={`w-4 h-4 ${isActive ? "text-amber-300" : "text-sky-400"}`}
                        />
                        <span>{item.label}</span>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-500"}`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Quick Actions at Bottom of Burger Menu */}
              <div className="pt-3 mt-2 border-t border-slate-800 space-y-2.5">
                {onOpenAdmissionModal && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAdmissionModal();
                    }}
                    className="w-full py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 active:scale-[0.99] text-slate-950 font-black rounded-xl text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <GraduationCap className="w-4 h-4 text-slate-950" />
                    <span>Apply for Admission 2026/27</span>
                  </button>
                )}

                <div className="flex items-center justify-between text-xs text-slate-400 px-2 pt-1">
                  <a
                    href={`tel:${SCHOOL_INFO.phone}`}
                    className="flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{SCHOOL_INFO.phone}</span>
                  </a>
                  <a
                    href={`mailto:${SCHOOL_INFO.email}`}
                    className="flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-sky-400" />
                    <span>info@sagarmathaschool.edu.np</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Backdrop overlay when mobile menu is open */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-xs transition-opacity"
          aria-hidden="true"
        />
      )}
    </>
  );
};
