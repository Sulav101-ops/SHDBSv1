import React, { useState } from 'react';
import { Bell, Search, AlertCircle, FileText, Calendar, ArrowRight, X, Printer, ShieldCheck } from 'lucide-react';
import { NOTICES, SCHOOL_INFO } from '../data/schoolData.ts';
import { Notice } from '../types/index.ts';

export const NoticeBoardSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeNoticeModal, setActiveNoticeModal] = useState<Notice | null>(null);

  const categories = ['All', 'Admission', 'Examination', 'Academic', 'Holiday'];

  const filteredNotices = NOTICES.filter((notice) => {
    const matchesCat = selectedCategory === 'All' || notice.category === selectedCategory;
    const matchesSearch =
      notice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notice.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notice.circularNo.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="notices" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-700 mb-2">
              <Bell className="w-4 h-4" />
              <span>Official Circulars</span>
              <span aria-hidden="true">·</span>
              <span>News & Notices</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display text-balance">
              Announcements, Examinations & School Circulars
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Stay informed with official notifications from the administration desk, examination controllers, and academic coordinators.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notices or circular #..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
            />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl mb-8 w-fit overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                selectedCategory === cat
                  ? 'bg-white text-sky-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Notice List */}
        <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl bg-white shadow-xs overflow-hidden mb-10">
          {filteredNotices.length > 0 ? (
            filteredNotices.map((notice) => (
              <div
                key={notice.id}
                onClick={() => setActiveNoticeModal(notice)}
                className="p-5 sm:p-6 hover:bg-slate-50/80 transition-colors cursor-pointer group flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2 text-xs">
                    <span className="font-mono text-slate-500 font-medium">{notice.circularNo}</span>
                    <span className="text-slate-300">·</span>
                    <span className="text-slate-500">{notice.date}</span>
                    <span className="text-slate-300">·</span>
                    <span className="font-semibold text-sky-700">{notice.category}</span>
                    {notice.isUrgent && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                        <AlertCircle className="w-3 h-3" /> Priority Notice
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors leading-snug">
                    {notice.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {notice.summary}
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-3">
                  <span className="text-xs font-bold text-sky-600 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                    <span>Read Circular</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center text-slate-500 text-sm">
              No notices found matching your search. Please try another query.
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <span>Official notices are authenticated by the Office of the Principal, SHDBS.</span>
          <span className="font-medium text-slate-700">Digital Notice Board Archive 2026</span>
        </div>
      </div>

      {/* Official Circular View Modal */}
      {activeNoticeModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 animate-fadeIn">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                <FileText className="w-4 h-4 text-sky-600" />
                <span>{activeNoticeModal.circularNo}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="p-1.5 text-slate-500 hover:text-slate-800 rounded hover:bg-slate-100 transition-colors"
                  title="Print Notice"
                >
                  <Printer className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveNoticeModal(null)}
                  className="p-1.5 text-slate-500 hover:text-slate-800 rounded hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Content - Official Letterhead Style */}
            <div className="p-6 sm:p-8">
              <div className="text-center pb-6 border-b border-slate-200 mb-6">
                <h4 className="font-extrabold text-lg text-sky-950 uppercase font-display">
                  {SCHOOL_INFO.name}
                </h4>
                <p className="text-xs text-red-700 font-semibold">{SCHOOL_INFO.nepaliName}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{SCHOOL_INFO.address}</p>
                <div className="inline-block px-3 py-1 bg-slate-100 rounded text-[11px] font-mono text-slate-600 mt-2">
                  Circular Ref: {activeNoticeModal.circularNo} · Date: {activeNoticeModal.date}
                </div>
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-4 leading-snug">
                {activeNoticeModal.title}
              </h3>

              <div className="text-xs sm:text-sm text-slate-700 whitespace-pre-line leading-relaxed space-y-4">
                {activeNoticeModal.content}
              </div>

              {/* Official Seal / Signoff */}
              <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-emerald-700 font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Officially Verified Circular</span>
                </div>
                <div className="text-right">
                  <div className="font-serif italic text-sm text-sky-900">Shanti Sharma</div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Office of the Principal
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 border-t border-slate-200 px-6 py-3 flex justify-end">
              <button
                onClick={() => setActiveNoticeModal(null)}
                className="px-4 py-2 bg-slate-900 text-white font-semibold text-xs rounded-lg hover:bg-slate-800 transition-colors"
              >
                Close Circular
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
