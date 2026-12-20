import React from "react";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Laptop,
  ShieldCheck,
  Quote,
  Target,
} from "lucide-react";

import { SCHOOL_INFO, LEADERSHIP_TEAM } from "../data/schoolData.ts";
import { PageId } from "../components/Header.tsx";
import BijayGautam from "../assets/images/Professional Campus Portrait.webp";
import STEAM_IMAGE from "../assets/images/Collaborative STEAM Robotics Lab.webp";
import Cleanup from "../assets/images/Sunny Schoolyard with Students and Bus.webp";
import BidurDhungana from "../assets/images/Sunlit Garden Portrait with Colorful Scarf.webp";
interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenAdmissionModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenAdmissionModal,
}) => {
  const Managing = LEADERSHIP_TEAM.find((leader) =>
    /Managing/i.test(leader.role),
  );

  const Academic = LEADERSHIP_TEAM.find((leader) =>
    /Academic/i.test(leader.role),
  );

  const features = [
    {
      title: "Safe & Supportive Environment",
      description:
        "We strive to create a welcoming and supportive environment where students feel safe, respected, and encouraged to discover their potential.",
      image: Cleanup,
      icon: ShieldCheck,
    },
    {
      title: "Quality Education",
      description:
        "We emphasize meaningful learning, academic development, critical thinking, and practical knowledge to prepare students for the future.",
      image: STEAM_IMAGE,
      icon: BookOpen,
    },
    {
      title: "Dedicated Faculty",
      description:
        "Our teachers guide and encourage students through supportive teaching, individual attention, and a commitment to continuous improvement.",
      image: BidurDhungana,
      icon: GraduationCap,
    },
    {
      title: "Technology & Innovation",
      description:
        "We encourage students to explore technology, develop digital skills, and engage with modern tools and innovative learning experiences.",
      image: BijayGautam,
      icon: Laptop,
    },
  ];

  const gallery = [
    Cleanup,
    BidurDhungana,
    BijayGautam,
  ];

  return (
    <main className="pt-15 sm:pt-28 bg-white min-h-screen">
      {/* 1. Welcome Section */}
      <section className="relative w-full h-[calc(100dvh-80px)] flex items-center overflow-hidden bg-slate-950">
        {/* Background Image */}
        <img
          loading="eager"
          fetchPriority="high"
          decoding="async"
          src={Cleanup}
          alt="Students at Sagarmatha Himal Darsan Boarding School"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Dark Overlay for Text Visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/20" />

        {/* Additional Bottom Overlay */}
        <div className="absolute inset-0 bg-slate-950/10" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-[0.2em] mb-5">
              <span className="w-8 h-[2px] bg-amber-400" />
              Welcome to Our School
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-white">
              Nurturing Minds,
              <span className="block text-[#048cfb]">Inspiring Futures.</span>
            </h1>

            <p className="mt-6 text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-2xl">
              Sagarmatha Himal Darsan Boarding School is committed to providing
              quality education in a caring and supportive environment. We focus
              on the intellectual, emotional, and social development of every
              student, preparing them to face the opportunities and challenges
              of tomorrow.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <button
                onClick={() => onNavigate("academics")}
                className="px-7 py-3.5 bg-[#048cfb] hover:bg-[#0370ca] text-white rounded-lg font-bold text-sm transition-all flex items-center gap-2 shadow-lg"
              >
                Explore Academics
                <ArrowRight size={17} />
              </button>

              <button
                onClick={onOpenAdmissionModal}
                className="px-7 py-3.5 border border-white/50 text-white hover:bg-white/15 rounded-lg font-bold text-sm transition-all backdrop-blur-sm"
              >
                Enroll Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Managing's Message */}
      {Managing && (
        <section className="min-h-[calc(100svh-80px)] flex items-center py-10 lg:py-12">
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Managing Image */}
              <div className="lg:col-span-4">
                <div className="relative max-w-[280px] lg:max-w-sm mx-auto">
                  <div className="absolute -inset-2 border-2 border-[#048cfb]/20 rounded-2xl translate-x-2 translate-y-2" />

                  <img
                    src={BidurDhungana}
                    alt={Managing.name}
                    className="relative w-full aspect-[4/5] object-cover rounded-2xl shadow-xl bg-slate-100"
                  />

                  <div className="absolute -bottom-4 left-4 right-4 bg-white p-4 rounded-xl shadow-lg border border-slate-100">
                    <h3 className="font-bold text-slate-900 text-base">
                      {Managing.name}
                    </h3>
                    <p className="text-sm text-[#048cfb] font-semibold">
                      {Managing.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Managing Message */}
              <div className="lg:col-span-8 lg:pl-4 mt-6 lg:mt-0">
                <div className="flex items-center gap-2 text-[#048cfb] text-xs font-bold uppercase tracking-widest mb-3">
                  <Quote size={17} />
                  Leadership Message
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 mb-5">
                  Message from the Managing Director
                </h2>

                <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  <p>Dear Students, Parents, and Well-Wishers,</p>

                  <p>
                    It is with great pride and responsibility that I welcome you
                    to Sagarmatha Himal Darsan Boarding School. Our commitment
                    is to nurture young minds through quality education,
                    discipline, knowledge, and strong moral values.
                  </p>

                  <p>
                    We believe education goes beyond textbooks and examinations.
                    It is about developing character, creativity, confidence,
                    critical thinking, and leadership. Our dedicated teachers
                    strive to create an environment where every student feels
                    encouraged to learn, participate, and grow.
                  </p>

                  <p>
                    Together with parents and the community, we aim to prepare
                    our students to become responsible, compassionate, and
                    capable individuals.
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-4 mt-5">
                  <p className="font-bold text-slate-900 text-sm">
                    Warm regards,
                  </p>
                  <p className="text-[#048cfb] font-semibold mt-1">
                    {Managing.name}
                  </p>
                  <p className="text-xs text-slate-500">Managing Director</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. Academic Director's Message */}
      {Academic && (
        <section className="min-h-[calc(100svh-80px)] flex items-center py-10 lg:py-12 bg-slate-50 border-y border-slate-200">
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Academic Message */}
              <div className="lg:col-span-8 order-2 lg:order-1">
                <div className="flex items-center gap-2 text-[#048cfb] text-xs font-bold uppercase tracking-widest mb-3">
                  <Quote size={17} />
                  Institutional Leadership
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 mb-5">
                  Message from the Academic Director
                </h2>

                <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  <p>
                    Dear Students, Parents, and Esteemed Members of Our
                    Community,
                  </p>

                  <p>
                    At our school, we believe that education goes beyond
                    textbooks and examinations. Our vision is to nurture
                    well-rounded individuals by promoting education through
                    culture, sports, practical skills, and technology. We follow
                    a child-centric approach, recognizing that every child is
                    unique, with individual talents, interests, and learning
                    abilities.
                  </p>

                  <p>
                    We strongly believe in motivation rather than force,
                    encouragement rather than pressure, and understanding rather
                    than comparison. We strive to create a positive and
                    supportive learning environment where students feel
                    confident to explore, express themselves, ask questions, and
                    discover their potential.
                  </p>

                  <p>
                    Our goal is not simply to prepare students for academic
                    success, but to equip them with the knowledge, skills,
                    values, creativity, and confidence they need to thrive in an
                    ever-changing world.
                  </p>

                  <p>
                    Together, let us make learning meaningful, joyful, and
                    purposeful.
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-4 mt-5">
                  <p className="font-bold text-slate-900 text-sm">
                    With best wishes,
                  </p>
                  <p className="text-[#048cfb] font-semibold mt-1">
                    {Academic.name}
                  </p>
                  <p className="text-xs text-slate-500">Academic Director</p>
                </div>
              </div>

              {/* Academic Director Image */}
              <div className="lg:col-span-4 order-1 lg:order-2">
                <div className="relative max-w-[280px] lg:max-w-sm mx-auto">
                  <div className="absolute -inset-2 border-2 border-[#048cfb]/20 rounded-2xl -translate-x-2 translate-y-2" />

                  <img
                    src={BijayGautam}
                    alt={Academic.name}
                    className="relative w-full aspect-[4/5] object-cover rounded-2xl shadow-xl bg-slate-100"
                  />

                  <div className="absolute -bottom-4 left-4 right-4 bg-white p-4 rounded-xl shadow-lg border border-slate-100">
                    <h3 className="font-bold text-slate-900 text-base">
                      {Academic.name}
                    </h3>
                    <p className="text-sm text-[#048cfb] font-semibold">
                      {Academic.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Why Choose Our School */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              Why Choose Sagarmatha Himal Darsan?
            </h2>

            <p className="text-slate-500 mt-4 leading-relaxed">
              We believe in developing well-rounded individuals through
              meaningful education, guidance, and experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#048cfb]/50 hover:shadow-xl transition-all duration-300"
                >
                  <div className="h-52 overflow-hidden bg-slate-100">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-6">
                    <div className="w-11 h-11 rounded-xl bg-sky-50 text-[#048cfb] flex items-center justify-center mb-5">
                      <Icon size={22} />
                    </div>

                    <h3 className="font-bold text-lg text-slate-900 mb-3">
                      {feature.title}
                    </h3>

                    <p className="text-sm text-slate-500 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. School Gallery */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#048cfb] mb-3">
                Life at Our School
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
                Moments That Inspire
              </h2>

              <p className="text-sm text-slate-500 mt-3">
                A glimpse into our school environment and activities.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {gallery.map((image, index) => (
              <div
                key={image}
                className="group overflow-hidden rounded-2xl h-64 md:h-80 bg-slate-200"
              >
                <img
                  src={image}
                  alt={`Sagarmatha Himal Darsan School gallery ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Final Call to Action */}
      <section className="py-20 bg-gradient-to-r from-sky-950 via-slate-900 to-sky-950 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#048cfb]/20 text-[#048cfb] flex items-center justify-center mx-auto mb-6">
            <HeartHandshake size={28} />
          </div>

          <h2 className="text-3xl sm:text-4xl font-black">
            Be a Part of Our Journey
          </h2>

          <p className="text-slate-300 mt-5 max-w-2xl mx-auto leading-relaxed">
            Give your child the opportunity to learn, grow, explore, and build a
            brighter future with Sagarmatha Himal Darsan Boarding School.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-9">
            <button
              onClick={onOpenAdmissionModal}
              className="px-8 py-3.5 bg-[#048cfb] hover:bg-[#0370ca] rounded-lg font-bold text-sm transition-all"
            >
              Apply for Admission
            </button>

            <button
              onClick={() => onNavigate("academics")}
              className="px-8 py-3.5 border border-white/30 hover:bg-white/10 rounded-lg font-bold text-sm transition-all"
            >
              Explore Academics
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
