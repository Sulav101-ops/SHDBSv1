import HomeStudentImage from "../assets/images/Schoolgirl Reading a Colorful Book.png";
import React from "react";
import { HeroSection } from "../components/HeroSection.tsx";
import { PageId } from "../components/Header.tsx";
import {
  SCHOOL_INFO,
  ACADEMIC_LEVELS,
  NOTICES,
  GALLERY_ITEMS,
} from "../data/schoolData.ts";
import {
  BookOpen,
  GraduationCap,
  Calendar,
  Image as ImageIcon,
  ArrowRight,
  ShieldCheck,
  Award,
  Users,
  Compass,
  MapPin,
  Phone,
  Mail,
  Clock,
  Sparkles,
} from "lucide-react";
import BijayGautam from "../assets/images/Professional Campus Portrait.webp";
import BidurDhungana from "../assets/images/Sunlit Garden Portrait with Colorful Scarf.webp";
import DipakDhungana from "../assets/images/Sunlit Garden Portrait with Colorful Scarf.webp";

interface HomePageProps {
  scrollY: number;
  onNavigate: (page: PageId) => void;
  onOpenAdmissionModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  scrollY,
  onNavigate,
  onOpenAdmissionModal,
}) => {
  const latestNotices = NOTICES.slice(0, 3);
  const previewGallery = GALLERY_ITEMS.slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* 1. Full Hero Courtyard with Live Clouds & #048cfb Statistics Strip */}
      <HeroSection
        scrollY={scrollY}
        onOpenAdmissionModal={onOpenAdmissionModal}
      />

      {/* 2. Welcome from the Leadership & Institutional Overview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: School Identity */}
            <div className="lg:col-span-6 space-y-6">
              <div className=" inline-flex items-center gap-2 px-3 py-1 bg-sky-50 text-sky-900 rounded-full text-xs font-bold uppercase tracking-wider border border-sky-200/80 ">
                <Compass className="w-3.5 h-3.5 text-sky-600" />
                <span>Estd. 2010 (2067 B.S.) · Belgachi, Nepal</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-display">
                Shaping Bright Futures Through Quality Education
              </h2>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                For over 28 years,{" "}
                <strong className="text-slate-900">
                  Sagarmatha Himal Darsan Boarding School
                </strong>{" "}
                has been dedicated to nurturing young minds through academic
                excellence, strong ethical values, and holistic development.
                Recognized by the Ministry of Education, Science & Technology
                and the National Examinations Board (NEB), our school provides a
                supportive, disciplined, and modern learning environment for
                students from Nursery to Grade 10. We believe in empowering
                every student with the knowledge, skills, and confidence to
                become responsible individuals and visionary leaders of
                tomorrow.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => onNavigate("about")}
                  className="px-6 py-3 bg-[#048cfb] hover:bg-[#0370ca] text-white font-bold rounded-lg text-sm inline-flex items-center gap-2 transition-all shadow-md hover:gap-3 cursor-pointer"
                >
                  <span>Learn About Our Heritage & Mission</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
                <button
                  onClick={() => onNavigate("academics")}
                  className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-lg text-sm inline-flex items-center gap-2 transition-all cursor-pointer border border-slate-200"
                >
                  <span>View Academic Curriculum</span>
                </button>
              </div>
            </div>

            {/* Right Column: Founder & Motto Card */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl bg-gradient-to-br from-sky-950 via-slate-900 to-sky-900 text-white p-5 shadow-2xl overflow-hidden border border-slate-800">
                <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 space-y-4 sm:space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs font-semibold text-amber-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>School Philosophy</span>
                  </div>

                  <blockquote className="text-base sm:text-xl font-medium leading-relaxed italic text-slate-100">
                    &ldquo;{SCHOOL_INFO.motto}&rdquo;
                  </blockquote>

                  {/* Description and student image */}
                  <div className="grid grid-cols-[minmax(0,1fr)_9rem] sm:grid-cols-[minmax(0,1fr)_16rem] gap-4 sm:gap-7 items-center">
                    <p className="text-xs sm:text-sm leading-7 text-slate-300">
                      Education at Sagarmatha Himal Darsan goes beyond
                      textbooks. We nurture character, encourage curiosity and
                      critical thinking, and instil pride in Nepal's rich
                      cultural heritage while equipping students with the
                      knowledge, skills, and confidence to thrive in an
                      ever-changing global world.
                    </p>

                    <img
                      src={HomeStudentImage}
                      alt="Student exploring knowledge"
                      className="w-full aspect-[3/4] object-cover object-center rounded-xl shadow-xl transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>

                  <div className="pt-3 sm:pt-4 border-t border-white/15 flex items-center justify-between gap-3 text-xs text-slate-300"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Leadership Team */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#048cfb]">
              Leadership & Management
            </span>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display mt-2">
              Meet Our Leadership Team
            </h2>

            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Meet the dedicated leaders who guide our vision, inspire our
              community, and work together to shape the future of our students.
            </p>
          </div>

          {/* Team Members */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {/* Managing Director */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="h-64 sm:h-60 overflow-hidden bg-slate-200">
                <img
                  src={DipakDhungana}
                  alt="Managing Director"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="text-lg font-bold text-slate-900">
                  Dipak Dhungana
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-[#048cfb] mt-2">
                  Chairman
                </p>
              </div>
            </div>

            {/* Chairman */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="h-64 sm:h-60 overflow-hidden bg-slate-200">
                <img
                  src={BidurDhungana}
                  alt="Chairman"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="text-lg font-bold text-slate-900">
                  Bidur Dhungana
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-[#048cfb] mt-2">
                  Managing Director
                </p>
              </div>
            </div>

            {/* Principal */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="h-64 sm:h-60 overflow-hidden bg-slate-200">
                <img
                  src={BijayGautam}
                  alt="Principal"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="text-lg font-bold text-slate-900">
                  Birendra Dhungana
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-[#048cfb] mt-2">
                  Principal
                </p>
              </div>
            </div>
            {/* Academic Director */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="h-64 sm:h-60 overflow-hidden bg-slate-200">
                <img
                  src={BijayGautam}
                  alt="Academic Director"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="text-lg font-bold text-slate-900">
                  Bijay Gautam
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-[#048cfb] mt-2">
                  Academic Director
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Latest Notices & Circulars Bar */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#048cfb]">
                Official Circulars
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display mt-1">
                Latest News & Notices
              </h2>
            </div>
            <button
              onClick={() => onNavigate("notices")}
              className="text-xs font-bold text-[#048cfb] hover:text-sky-800 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>View All Circulars</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestNotices.map((notice) => (
              <div
                key={notice.id}
                onClick={() => onNavigate("notices")}
                className="p-5 rounded-xl border border-slate-200/80 bg-slate-50/70 hover:bg-white hover:border-[#048cfb] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                    <span className="font-mono font-bold text-sky-800">
                      {notice.circularNo}
                    </span>
                    <span>{notice.date}</span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm line-clamp-2 hover:text-[#048cfb] transition-colors">
                    {notice.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                    {notice.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200/60 text-[11px] font-bold text-[#048cfb]">
                  Read Notice Circular →
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Campus Gallery Preview Strip */}
      <section className="py-16 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                School Photography
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white font-display mt-1">
                Life at Sagarmatha Himal Darsan
              </h2>
            </div>
            <button
              onClick={() => onNavigate("gallery")}
              className="text-xs font-bold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>
                Open Full School Gallery ({GALLERY_ITEMS.length} Photos)
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {previewGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => onNavigate("gallery")}
                className="group relative aspect-4/3 rounded-xl overflow-hidden cursor-pointer shadow-lg bg-slate-900 border border-slate-800"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent opacity-85 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                  <div className="text-[11px] font-bold text-white leading-tight">
                    {item.title}
                  </div>
                  <div className="text-[10px] text-amber-400 font-semibold">
                    {item.category}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
