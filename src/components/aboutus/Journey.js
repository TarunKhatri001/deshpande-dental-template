"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  MapPin,
  Building2,
  TrendingUp,
  CheckCircle,
  Home,
  ImageOff,
} from "lucide-react";
import Link from "next/link";

export default function JourneySection({ milestones = [] }) {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visibleItems, setVisibleItems] = useState([]);

  // Safety check for milestones
  if (!milestones || milestones.length === 0) return null;

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const { top, height } = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const start = top - windowHeight / 2;
      const progress = Math.min(Math.max(Math.abs(start) / height, 0), 1);

      if (top < windowHeight && top + height > 0) {
        setScrollProgress(progress);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            setVisibleItems((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = document.querySelectorAll(".timeline-item");
    elements.forEach((el) => observer.observe(el));

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const theme = {
    blue: {
      gradient: "from-[#E0F2FE] via-[#E6FFFA] to-[#CCFBF1]",
      textGradient: "from-[#00B7FF] via-[#7EE7FF] to-[#11CAB7]",
      shadow: "shadow-[0_10px_30px_rgba(17,202,183,0.15)]",
      imageShadow: "shadow-[0_12px_35px_rgba(17,202,183,0.25)]",
      text: "text-[#00B7FF]",
      icon: "text-[#00B7FF]",
    },
    yellow: {
      gradient: "from-[#FFF9EE] via-[#FFF1D6] to-[#FFE29E]",
      textGradient: "from-[#F59E0B] to-[#D97706]",
      shadow: "shadow-[0_10px_30px_rgba(255,209,102,0.20)]",
      imageShadow: "shadow-[0_12px_35px_rgba(255,209,102,0.35)]",
      text: "text-[#F59E0B]",
      icon: "text-[#F59E0B]",
    },
  };

  // Helper to get icon based on index
  const getIcon = (index) => {
    const icons = [
      <Building2 key={1} className="w-6 h-6" />,
      <TrendingUp key={2} className="w-6 h-6" />,
      <CheckCircle key={3} className="w-6 h-6" />,
      <MapPin key={4} className="w-6 h-6" />,
      <Home key={5} className="w-6 h-6" />,
    ];
    return icons[index % icons.length];
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans relative selection:bg-[#E6FBFF] selection:text-[#00B7FF]">
      <div className="relative z-10 container mx-auto px-6 pt-12 pb-24 md:py-24">
        <div className="text-center mb-16 md:mb-32 relative animate-fade-in-up">
          <span className="inline-flex items-center text-xs font-bold uppercase tracking-wide text-[#0EA5E9] bg-[#E6F8FF] px-4 py-2 rounded-full mb-6 border border-[#BAE6FD]">
              {milestones && milestones.length > 0 ? `Since ${milestones[0].year}` : ""}
          </span>

          <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold leading-tight mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0EA5E9] via-[#11CAB7] to-[#065F46]">
              Our Journey of Care
            </span>
          </h2>

          <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
            From a single clinic to{" "}
            <span className="text-[#0EA5E9] font-bold">three landmarks</span>. A
            story of growth, trust, and advanced dentistry.
          </p>
        </div>

        <div ref={containerRef} className="relative max-w-screen-xl mx-auto">
          <div className="absolute left-6 top-0 bottom-0 w-[2px] border-l-2 border-dashed border-slate-200 md:hidden" />

          <div
            className="absolute top-0 left-0 w-full h-full pointer-events-none hidden md:block"
            style={{ height: "100%" }}
          >
            <svg
              className="w-full h-full"
              preserveAspectRatio="none"
              viewBox="0 0 100 100"
            >
              <path
                d="M 50 0 C 50 10, 20 10, 20 20 S 80 30, 80 40 S 20 50, 20 60 S 80 70, 80 82"
                vectorEffect="non-scaling-stroke"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M 50 0 C 50 10, 20 10, 20 20 S 80 30, 80 40 S 20 50, 20 60 S 80 70, 80 82"
                vectorEffect="non-scaling-stroke"
                fill="none"
                stroke="url(#gradient-thread)"
                strokeWidth="3"
                strokeDasharray="1"
                strokeDashoffset={1 - scrollProgress * 100}
                className="transition-all duration-100 ease-out"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <defs>
                <linearGradient
                  id="gradient-thread"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#00B7FF" />
                  <stop offset="50%" stopColor="#11CAB7" />
                  <stop offset="100%" stopColor="#11CAB7" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {milestones.map((item, index) => {
            const isLeft = index % 2 === 0;
            const isVisible = visibleItems.includes(index);
            const currentTheme = index % 2 === 0 ? theme.blue : theme.yellow;

            const shape =
              index % 2 === 0
                ? "rounded-tl-[80px] rounded-br-[80px] rounded-tr-[24px] rounded-bl-[24px]"
                : "rounded-tr-[80px] rounded-bl-[80px] rounded-tl-[24px] rounded-br-[24px]";

            return (
              <div
                key={index}
                data-index={index}
                className={`timeline-item flex flex-col md:flex-row justify-between items-center mb-20 md:mb-40 last:mb-0 last:pb-20 relative group transition-all duration-1000 transform ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-24"
                } ${isLeft ? "" : "md:flex-row-reverse"}`}
              >
                <div className="absolute left-6 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-4 border-[#11CAB7] md:hidden z-20" />

                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 hidden md:flex items-center justify-center">
                  <div
                    className={`w-6 h-6 rounded-full bg-gradient-to-br ${currentTheme.textGradient} shadow-lg ring-4 ring-white z-10`}
                  />
                </div>

                <div
                  className={`w-full md:w-5/12 pl-24 md:pl-0 z-10 text-left ${
                    isLeft ? "md:text-right" : "md:text-left"
                  }`}
                >
                  <div className="transition-all duration-500 delay-100 group-hover:-translate-y-2">
                    <div
                      className={`inline-flex items-center gap-3 mb-4 flex-row ${
                        isLeft ? "md:flex-row-reverse" : "md:flex-row"
                      }`}
                    >
                      <span
                        className={`text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br ${currentTheme.textGradient} opacity-40 font-serif leading-tight pb-1`}
                      >
                        {item.year}
                      </span>
                      <div
                        className={`h-1 w-8 md:w-12 rounded-full bg-gradient-to-r ${currentTheme.textGradient}`}
                      />
                    </div>

                    <h3 className="text-2xl md:text-4xl font-bold text-slate-800 mb-6 leading-tight">
                      {item.title}
                    </h3>

                    <div
                      className={`p-6 md:p-8 rounded-[24px] bg-white border border-slate-200 relative overflow-hidden group/card ${currentTheme.shadow} transition-all duration-500`}
                    >
                      <div
                        className={`absolute top-0 bottom-0 w-1.5 bg-gradient-to-b ${
                          currentTheme.textGradient
                        } left-0 ${
                          isLeft ? "md:right-0 md:left-auto" : "md:left-0"
                        }`}
                      />

                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${currentTheme.gradient} opacity-0 group-hover/card:opacity-[0.05] transition-opacity duration-500 pointer-events-none`}
                      />

                      <div
                        className={`flex items-center gap-3 mb-4 flex-row ${
                          isLeft ? "md:flex-row-reverse" : "md:flex-row"
                        }`}
                      >
                        <div className="p-2 bg-slate-50 rounded-full group-hover/card:scale-110 transition-transform duration-300">
                          {/* Dynamic Icon with Correct Colors */}
                          {React.cloneElement(getIcon(index), {
                            className: `w-6 h-6 ${currentTheme.icon}`,
                          })}
                        </div>
                        <span
                          className={`font-bold text-sm uppercase tracking-wider ${currentTheme.text}`}
                        >
                          {item.subtitle}
                        </span>
                      </div>

                      <p className="text-base md:text-lg text-slate-600 leading-relaxed font-medium relative z-10">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className={`w-full md:w-5/12 pl-24 md:pl-0 mt-8 md:mt-0 z-10 flex justify-start ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  <div className="relative group/image cursor-pointer w-full max-w-md">
                    <div
                      className={`p-[2px] bg-gradient-to-br ${currentTheme.gradient} ${shape} ${currentTheme.imageShadow} transform transition-all duration-700`}
                    >
                      <div
                        className={`relative w-full aspect-[4/5] overflow-hidden ${shape} bg-slate-50 h-full`}
                      >
                        {/* Dynamic Image with Fallback Logic */}
                        <Image
                          src={item.img}
                          alt={item.title}
                          fill
                          className="object-cover transition-transform duration-1000 relative z-10"
                          unoptimized
                        />

                        <div className="absolute inset-0 hidden flex-col items-center justify-center bg-slate-100 text-slate-400 z-0">
                          <ImageOff size={48} className="mb-2 opacity-50" />
                          <span className="text-sm font-semibold">
                            Image Unavailable
                          </span>
                        </div>

                        <div className="absolute inset-0 bg-gradient-to-t from-[#065F46]/40 via-transparent to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-500 z-20" />

                        <div className="absolute bottom-8 left-8 text-white opacity-100 translate-y-0 transition-all duration-500 z-30">
                          <Link
                            href="/gallery"
                            className="font-bold text-lg tracking-wide border-l-2 border-white pl-3"
                          >
                            Gallery
                          </Link>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`absolute -top-4 md:-top-6 -right-2 md:-right-4 bg-white border border-slate-100 p-3 md:p-4 rounded-2xl shadow-xl transform rotate-6 transition-all duration-500 z-30 ${
                        isLeft ? "md:-right-4" : "md:-left-4 md:right-auto"
                      }`}
                    >
                      <div
                        className={`text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${currentTheme.textGradient}`}
                      >
                        {item.year}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
