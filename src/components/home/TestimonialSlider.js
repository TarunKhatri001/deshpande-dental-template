"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Sparkles,
} from "lucide-react";

export default function TestimonialSlider({ testimonials = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const startX = useRef(null);
  const deltaX = useRef(0);

  if (!testimonials || testimonials.length === 0) return null;

  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
    setIsAutoPlaying(false);
  };

  function onTouchStart(e) {
    setIsAutoPlaying(false);
    startX.current = e.touches[0].clientX;
    deltaX.current = 0;
  }

  function onTouchMove(e) {
    if (startX.current == null) return;
    deltaX.current = e.touches[0].clientX - startX.current;
  }

  function onTouchEnd() {
    if (startX.current == null) return;
    const threshold = 50;
    if (deltaX.current > threshold) handlePrev();
    else if (deltaX.current < -threshold) handleNext();

    startX.current = null;
    deltaX.current = 0;
  }

  return (
    <div
      id="testimonial-slider"
      className="min-h-[100dvh] bg-white flex flex-col items-center justify-center py-20 md:py-24 px-4 sm:px-6 lg:px-8 font-sans overflow-hidden relative"
    >
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-64 h-64 md:w-96 md:h-96 bg-cyan-400/5 rounded-full filter blur-[60px] md:blur-[100px] opacity-20"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 md:w-96 md:h-96 bg-yellow-400/5 rounded-full filter blur-[60px] md:blur-[100px] opacity-20"></div>
      </div>

      <div className="flex justify-center mb-12 md:mb-16 relative z-10 w-full">
        <div className="relative w-full max-w-3xl px-2 md:px-4">
          <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400/30 via-white/10 to-yellow-400/30 rounded-[3rem] blur-2xl opacity-100"></div>

          <div className="relative bg-white rounded-[2rem] px-6 md:px-12 py-8 shadow-sm border border-white/60 text-center w-full">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-full mb-4 border border-slate-100">
              <Sparkles className="w-3.5 h-3.5 text-[#00B7FF]" />
              <span className="text-[10px] md:text-xs font-bold text-[#082F3E] tracking-wide uppercase">
                Real Stories, Real Smiles
              </span>
            </div>
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight mb-3 leading-tight">
              Patient Stories &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                Transformations
              </span>
            </h2>
            <p className="text-slate-600 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
              We treat people, not just teeth. See what our community has to say
              about their journey to a confident smile.
            </p>
          </div>
        </div>
      </div>

      <div
        className="relative w-full max-w-5xl mx-auto z-10"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <button
          onClick={handlePrev}
          className="hidden md:flex absolute top-1/2 -left-4 lg:-left-16 transform -translate-y-1/2 w-14 h-14 bg-white/90 rounded-full shadow-lg items-center justify-center transition hover:scale-105 active:scale-95 z-30 border border-slate-100"
        >
          <ChevronLeft className="w-6 h-6 text-[#009EDB]" />
        </button>

        <button
          onClick={handleNext}
          className="hidden md:flex absolute top-1/2 -right-4 lg:-right-16 transform -translate-y-1/2 w-14 h-14 bg-white/90 rounded-full shadow-lg items-center justify-center transition hover:scale-105 active:scale-95 z-30 border border-slate-100"
        >
          <ChevronRight className="w-6 h-6 text-[#009EDB]" />
        </button>

        <div className="grid grid-cols-1 place-items-center w-full perspective-1000">
          {testimonials.map((item, index) => {
            let position =
              "opacity-0 pointer-events-none scale-90 translate-x-0 z-0";

            let style = {
              background:
                "linear-gradient(180deg,#ffffff 0%,#fefcf8 100%), radial-gradient(260px 160px at 12% 8%, rgba(0,183,255,0.18), transparent 45%), radial-gradient(260px 160px at 88% 92%, rgba(255,209,102,0.55), transparent 40%), radial-gradient(220px 120px at 10% 10%, rgba(0,183,255,0.22), transparent 30%), radial-gradient(220px 120px at 90% 90%, rgba(255,209,102,0.42), transparent 30%)",
            };

            if (index === activeIndex) {
              position = "opacity-100 scale-100 z-20 translate-x-0";
              style = {
                ...style,
                boxShadow:
                  "0 22px 60px rgba(0,183,255,0.12), 0 10px 30px rgba(255,209,102,0.15)",
              };
            } else if (
              index ===
              (activeIndex - 1 + testimonials.length) % testimonials.length
            ) {
              position =
                "opacity-40 scale-90 -translate-x-16 md:-translate-x-32 z-10 blur-[1px] pointer-events-none";
            } else if (index === (activeIndex + 1) % testimonials.length) {
              position =
                "opacity-40 scale-90 translate-x-16 md:translate-x-32 z-10 blur-[1px] pointer-events-none";
            }

            return (
              <div
                key={item.id}
                className={`col-start-1 row-start-1 w-full max-w-[85%] md:max-w-2xl rounded-3xl p-6 sm:p-8 md:p-12 transition-all duration-700 ease-[cubic-bezier(.2,.9,.2,1)] transform border border-white/60 ${position}`}
                style={style}
              >
                <div className="absolute top-6 right-6 md:top-8 md:right-10 opacity-[0.06]">
                  <Quote className="w-16 h-16 md:w-24 md:h-24 text-[#082F3E]" />
                </div>

                <div className="flex flex-col h-full justify-between relative">
                  <div className="mb-4 md:mb-8">
                    <div className="flex gap-1 mb-4 md:mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={20}
                          className={`${
                            i < item.rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-slate-200"
                          }`}
                        />
                      ))}
                    </div>
                    <blockquote className="text-xl sm:text-lg md:text-2xl font-medium text-[#082F3E] leading-relaxed">
                      "{item.text}"
                    </blockquote>
                  </div>

                  <div className="flex items-center gap-4 md:gap-5 border-t border-slate-100 pt-6 mt-auto">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-lg md:text-xl font-bold text-white bg-gradient-to-br from-[#00B7FF] to-[#11CAB7] shadow-md shrink-0">
                      {item.image}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-base md:text-lg font-bold text-[#082F3E] flex flex-wrap items-center gap-2 truncate">
                        {item.name}
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-50 text-[10px] md:text-xs font-medium text-[#009EDB] border border-cyan-100 shrink-0">
                          <CheckCircle className="w-3 h-3" /> Verified
                        </span>
                      </h4>
                      <p className="text-sm text-slate-500 font-medium truncate">
                        {item.treatment}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col items-center gap-6 mt-10 md:mt-12 relative z-20">
          <div className="flex gap-3">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActiveIndex(idx);
                  setIsAutoPlaying(false);
                }}
                className={`transition-all duration-300 rounded-full ${
                  idx === activeIndex
                    ? "w-8 h-2 bg-[#00B7FF]"
                    : "w-2 h-2 bg-slate-300 hover:bg-cyan-200"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex md:hidden gap-8">
            <button
              onClick={handlePrev}
              className="p-4 rounded-full bg-white shadow-lg border border-slate-100 text-slate-600 active:scale-95 transition-transform"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={handleNext}
              className="p-4 rounded-full bg-white shadow-lg border border-slate-100 text-slate-600 active:scale-95 transition-transform"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
