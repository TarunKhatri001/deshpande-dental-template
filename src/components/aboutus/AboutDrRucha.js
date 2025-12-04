"use client";
import React from "react";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import { GraduationCap, Activity, Wand2, Wrench, Smile } from "lucide-react";

export default function AboutDrRucha({ data }) {
  if (!data) return null;

  return (
    <div className="bg-white relative overflow-x-hidden font-sans">
      <section className="relative z-10 max-w-[95%] mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-[26px]">
          <div className="flex flex-col-reverse md:flex-row items-start">
            <div className="w-full py-8 md:p-10 md:w-3/5">
              <h1 className="mt-4 text-3xl md:text-4xl text-center mx-auto font-extrabold text-gray-900 mb-6">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0EA5E9] via-[#11CAB7] to-[#065F46]">
                  About {data.name}
                </span>
              </h1>

              <div className="text-slate-700 space-y-4 text-lg leading-relaxed mb-6">
                <ReactMarkdown>{data.bio}</ReactMarkdown>
              </div>

              <div className="pt-6 px-4 border-t border-slate-100">
                <h4 className="text-sm font-bold text-[#0EA5E9] uppercase tracking-wider mb-4">
                  Education & Qualifications
                </h4>
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
                  {data.education &&
                    data.education.map((edu, index) => (
                      <div key={index} className="flex items-center gap-3">
                        {/* ORIGINAL LOGIC RESTORED: Index 0 = GradCap, Index 1 = Activity */}
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-md ${
                            index === 0
                              ? "bg-gradient-to-br from-[#00B7FF] to-[#11CAB7] text-white shadow-cyan-500/20"
                              : "bg-white border border-[#11CAB7] text-[#11CAB7] shadow-sm"
                          }`}
                        >
                          {index === 0 ? (
                            <GraduationCap className="w-5 h-5" />
                          ) : (
                            <Activity className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">
                            {edu.degree}
                          </p>
                          <p className="text-xs text-slate-500">{edu.school}</p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>

            <div className="w-full md:w-2/5 relative py-8 md:p-12 shrink-0">
              <div className="relative w-full aspect-[3/4] rounded-[24px] overflow-hidden shadow-[0px_0px_50px_10px_rgba(253,224,71,0.25)] transition-all duration-500 ease-out group hover:-translate-y-1">
                <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(253,224,71,0.2)_0%,transparent_70%)] opacity-40 group-hover:opacity-70 transition-opacity duration-500"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#082F3E]/20 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Image
                  src={data.image}
                  alt={data.imageAlt || data.name}
                  fill
                  className="object-cover object-top relative z-10 hover:scale-105 transition-transform duration-700 ease-out"
                  priority
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 relative">
          <div className="pointer-events-none absolute right-[-60px] top-[-20px] h-[200px] w-[200px] rounded-full bg-[#E6FBFF] blur-3xl opacity-60 z-0"></div>

          <div className="text-center mb-10 relative z-10">
            <h2 className="mt-2 text-3xl font-extrabold">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0EA5E9] via-[#11CAB7] to-[#065F46]">
                {data.name.split(" ").slice(0, 2).join(" ")}'s Specialities
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
            {data.expertise &&
              data.expertise.map((item, index) => {
                const icons = [
                  <Activity key="1" className="text-[#00B7FF] w-6 h-6" />,
                  <Wand2 key="2" className="text-[#11CAB7] w-6 h-6" />,
                  <Wrench key="3" className="text-[#5C6BC0] w-6 h-6" />,
                  <Smile key="4" className="text-[#EF5350] w-6 h-6" />,
                ];
                const bgs = [
                  "bg-[#E6F8FF]",
                  "bg-[#E0F7FA]",
                  "bg-[#E8EAF6]",
                  "bg-[#FFEBEE]",
                ];

                return (
                  <ExpertiseCard
                    key={index}
                    icon={icons[index % 4]}
                    bg={bgs[index % 4]}
                    title={item.title}
                    desc={item.desc}
                  />
                );
              })}
          </div>
        </div>
      </section>
    </div>
  );
}

function ExpertiseCard({ icon, bg, title, desc }) {
  return (
    <div className="group bg-white rounded-[20px] p-5 border border-[#00B7FF] shadow-[0_0px_15px_rgba(0,183,255,0.3)] hover:shadow-[0_0px_25px_rgba(0,183,255,0.5)] transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-center gap-4 mb-3">
        <div
          className={`w-10 h-10 rounded-full ${bg} flex items-center justify-center shrink-0`}
        >
          {icon}
        </div>
        <h3 className="text-lg font-bold text-slate-800 leading-tight">
          {title}
        </h3>
      </div>
      <p className="text-slate-600 text-sm pl-[56px] -mt-2">{desc}</p>
    </div>
  );
}
