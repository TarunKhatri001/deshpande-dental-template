"use client";
import React from "react";
import Image from "next/image";
import { GraduationCap, Award, CircleStar, CheckCircle2 } from "lucide-react";
import Link from "next/link";

// Reusable Card Component
const DoctorCard = ({ doctor }) => {
  return (
    <div className="bg-white rounded-[2rem] border border-[#00B7FF]/30 shadow-[0_8px_30px_rgba(0,183,255,0.12)] hover:shadow-[0_12px_40px_rgba(0,183,255,0.2)] transition-all duration-300 overflow-hidden w-full max-w-xl mx-auto group flex flex-col">
      <div className="p-4 pb-0">
        <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[1.5rem] shadow-[0_20px_40px_-5px_rgba(250,204,21,0.15)]">
          <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.2)_0%,transparent_70%)] opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#082F3E]/20 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <Image
            src={doctor.image}
            alt={`${doctor.name}`}
            fill
            className="w-full h-full object-cover relative z-10 hover:scale-105 transition-transform duration-700 ease-out"
            unoptimized
          />
        </div>
      </div>

      {/* Content Section */}
      <div className="px-8 pt-6 pb-8 flex flex-col flex-grow">
        <div className="mb-4">
          <h3 className="text-3xl font-bold text-[#082F3E] tracking-tight">
            {doctor.name}
          </h3>
          <div className="flex flex-col gap-2 mt-3 text-sm font-medium">
            <div className="flex items-center gap-2 text-[#009EDB]">
              <GraduationCap className="w-4 h-4" />
              <span>{doctor.qualifications}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500">
              <CircleStar className="w-4 h-4 text-[#009EDB]" />
              <span>{doctor.specialties}</span>
            </div>
          </div>
        </div>

        <hr className="border-slate-100 mb-5" />

        <div className="mb-8 flex-grow">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-[#009EDB]" />
            <h4 className="font-bold text-[#082F3E]">Areas of Expertise</h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {doctor.expertise.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-slate-100 shadow-[0_0_15px_0_rgba(250,204,21,0.15)] hover:shadow-[0_0_20px_0_rgba(250,204,21,0.25)] transition-all duration-300 group/item"
              >
                <CheckCircle2 className="w-4 h-4 text-[#11CAB7] flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                <span className="text-black text-sm font-semibold group-hover/item:text-[#082F3E]">
                  {typeof item === "object" ? item.title : item}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Link
          href={`/about-us#${doctor.id}`}
          className="w-full inline-flex items-center justify-center h-12 rounded-full bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] text-white font-bold text-sm tracking-wide shadow-[0_4px_14px_rgba(0,183,255,0.25)] hover:shadow-[0_6px_20px_rgba(0,183,255,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
        >
          know more about {doctor.name.split(" ").slice(0, 2).join(" ")}
        </Link>
      </div>
    </div>
  );
};

export default function DoctorsSection({ doctors = [] }) {
  if (!doctors || doctors.length === 0) return null;

  return (
    <section className="py-16 bg-white min-h-screen flex flex-col items-center justify-center p-4 font-sans">
      <div className="max-w-7xl w-full">
        <div className="flex justify-center mb-12">
          <div className="relative z-10">
            <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400/30 via-white/10 to-yellow-400/30 rounded-full blur-2xl opacity-100"></div>
            <div className="relative bg-white rounded-full px-12 py-4 shadow-sm text-center">
              <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight">
                Our{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                  Specialists
                </span>
              </h2>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 justify-items-center items-start">
          {doctors.map((doctor, index) => (
            <DoctorCard key={index} doctor={doctor} />
          ))}
        </div>
      </div>
    </section>
  );
}
