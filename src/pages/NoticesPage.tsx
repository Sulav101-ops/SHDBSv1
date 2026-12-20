import React, { useState } from "react";
import {
  Bell,
  Search,
  AlertCircle,
  FileText,
  Calendar,
  ArrowRight,
  X,
  Printer,
  ShieldCheck,
  ChevronRight,
  Home,
} from "lucide-react";
import { LIBRARY_IMAGE, NOTICES, SCHOOL_INFO } from "../data/schoolData.ts";
import { Notice } from "../types/index.ts";
import { PageId } from "../components/Header.tsx";

import { PageHero } from "../components/PageHero.tsx";

interface NoticesPageProps {
  onNavigate: (page: PageId) => void;
  onOpenAdmissionModal: () => void;
}

export const NoticesPage: React.FC<NoticesPageProps> = ({
  onNavigate,
  onOpenAdmissionModal,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeNoticeModal, setActiveNoticeModal] = useState<Notice | null>(
    null,
  );

  const categories = ["All", "Admission", "Examination", "Academic", "Holiday"];

  const filteredNotices = NOTICES.filter((notice) => {
    const matchesCat =
      selectedCategory === "All" || notice.category === selectedCategory;
    const matchesSearch =
      notice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notice.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (notice.circularNo &&
        notice.circularNo.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="pt-10 sm:pt-28 bg-slate-50 min-h-screen">
      {/* 1. Page Header & Breadcrumbs */}
      <PageHero
        image={LIBRARY_IMAGE}
        eyebrow="Official Circulars · School Administration"
        title="News, Notices &"
        accent="Announcements"
        description="Stay informed about examination routines, holidays, admission updates, and important academic announcements."
        onNavigate={onNavigate}
        onOpenAdmissionModal={onOpenAdmissionModal}
      />

      {/* 2. Urgent Announcement Banner */}
      <section className="bg-amber-50 border-b border-amber-200/80 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-3 text-xs sm:text-sm text-amber-900 font-medium">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
          <span>
            <strong className="text-amber-950">
              Admissions 2026/27 Notice:
            </strong>{" "}
            Entrance examination registration is ongoing. Early inquiry is
            recommended due to limited seat allocations per section.
          </span>
        </div>
      </section>

      {/* 3. Search & Filter Bar */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto w-full sm:w-auto border border-slate-200/80">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat
                      ? "bg-sky-900 text-white shadow-xs font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Keyword Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search circulars, exams, fees..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb] transition-all"
              />
            </div>
          </div>

          {/* Notices List */}
          <div className="space-y-4">
            {filteredNotices.map((notice) => (
              <div
                key={notice.id}
                onClick={() => setActiveNoticeModal(notice)}
                className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-[#048cfb] hover:bg-white hover:shadow-md transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-3xl">
                  <div className="flex items-center gap-2.5 text-xs">
                    <span className="font-mono font-bold text-sky-800">
                      {notice.circularNo}
                    </span>
                    <span className="text-slate-300">·</span>
                    <span className="text-slate-500 font-medium">
                      {notice.date}
                    </span>
                    <span className="text-slate-300">·</span>
                    <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-700">
                      {notice.category}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 hover:text-[#048cfb] transition-colors">
                    {notice.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {notice.summary}
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-1.5 text-xs font-bold text-[#048cfb] sm:self-center">
                  <span>Read Official Circular</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}

            {filteredNotices.length === 0 && (
              <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-200 p-8">
                <FileText className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                <h4 className="font-bold text-slate-900 text-sm">
                  No circulars match your search
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Try searching another keyword or clear your category filter.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="mt-4 px-4 py-2 bg-[#048cfb] text-white text-xs font-bold rounded-lg cursor-pointer hover:bg-[#0370ca] transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Notice Viewer Modal */}
      {activeNoticeModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveNoticeModal(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-sky-800">
                  <span>{activeNoticeModal.circularNo}</span>
                  <span>·</span>
                  <span>{activeNoticeModal.date}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mt-1 font-display">
                  {activeNoticeModal.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveNoticeModal(null)}
                className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Circular Body */}
            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p className="p-4 bg-sky-50 rounded-xl text-sky-950 font-medium border border-sky-100">
                {activeNoticeModal.summary}
              </p>
              <div className="whitespace-pre-line text-xs sm:text-sm text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-100 font-sans">
                {activeNoticeModal.content}
              </div>
              <p>
                For inquiries or clarifications regarding this announcement,
                please contact the Administration Desk at {SCHOOL_INFO.phone} or
                email {SCHOOL_INFO.email}.
              </p>
            </div>

            {/* Modal Footer */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <div className="text-xs text-slate-500">
                Issued by:{" "}
                <strong className="text-slate-900">
                  Office of the Principal
                </strong>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-sky-700" />
                  <span>Print</span>
                </button>
                <button
                  onClick={() => setActiveNoticeModal(null)}
                  className="px-4 py-2 bg-[#048cfb] hover:bg-[#0370ca] text-white rounded-lg text-xs font-bold cursor-pointer transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
