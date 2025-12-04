"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function HeroSlider({ slides = [] }) {
  const [index, setIndex] = useState(0);
  const timeoutRef = useRef(null);
  const delay = 4000;
  const touchStartX = useRef(null);

  // Safety check
  if (!slides || slides.length === 0) return null;

  useEffect(() => {
    timeoutRef.current = setTimeout(
      () => setIndex((i) => (i + 1) % slides.length),
      delay
    );
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [index, slides.length]);

  function stopAutoplay() {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }

  function startAutoplay() {
    stopAutoplay();
    timeoutRef.current = setTimeout(
      () => setIndex((i) => (i + 1) % slides.length),
      delay
    );
  }

  useEffect(() => {
    function onKey(e) {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    }
    if (typeof window !== "undefined" && window.addEventListener) {
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
  }, [slides.length]);

  function onTouchStart(e) {
    stopAutoplay();
    const x = e?.touches && e.touches[0] ? e.touches[0].clientX : null;
    touchStartX.current = x;
  }

  function onTouchEnd(e) {
    startAutoplay();
    if (touchStartX.current == null) return;

    const endX =
      e?.changedTouches && e.changedTouches[0]
        ? e.changedTouches[0].clientX
        : null;

    if (endX == null) {
      touchStartX.current = null;
      return;
    }

    const dx = endX - touchStartX.current;
    if (dx > 50) prev();
    if (dx < -50) next();
    touchStartX.current = null;
  }

  function prev() {
    stopAutoplay();
    setIndex((i) => {
      const nextIndex = (i - 1 + slides.length) % slides.length;
      return nextIndex;
    });
  }

  function next() {
    stopAutoplay();
    setIndex((i) => (i + 1) % slides.length);
  }

  return (
    <header className="relative w-full bg-white">
      <div className="relative z-10">
        <div
          className="w-full h-[650px] md:h-[620px] lg:h-[680px] overflow-hidden relative group"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onMouseEnter={stopAutoplay}
          onMouseLeave={startAutoplay}
        >
          {slides.map((s, i) => (
            <div
              key={s.id ?? i}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                i === index ? "opacity-100 z-20" : "opacity-0 z-10"
              }`}
            >
              {/* Mobile Image */}
              <div className="block md:hidden w-full h-full relative">
                <Image
                  src={s.mobileImage || s.image}
                  alt={s.imageAlt || s.title || ""}
                  fill
                  className="object-cover object-top"
                  priority={i === 0}
                  unoptimized
                />
              </div>

              {/* Desktop Image */}
              <div className="hidden md:block w-full h-full relative">
                <Image
                  src={s.image}
                  alt={s.imageAlt || s.title || ""}
                  fill
                  className="object-cover object-center"
                  priority={i === 0}
                  unoptimized
                />
              </div>

              <div className="absolute inset-x-0 bottom-0 md:top-1/2 md:bottom-auto md:-translate-y-1/2 md:left-20 lg:left-28 z-30">
                <div className="max-w-2xl px-6 pb-16 pt-10 md:p-0 text-center md:text-left">
                  <span className="inline-flex items-center text-[10px] md:text-xs font-semibold uppercase tracking-wide text-[#0EA5E9] bg-white/90 md:bg-[#E6F8FF] px-3 py-1 rounded-full shadow-sm md:shadow-none mb-3 md:mb-0">
                    Trusted in Solapur
                  </span>

                  <h1 className="mt-2 md:mt-4 text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
                    <span className="text-[#08303E] drop-shadow-sm md:[text-shadow:0_3px_6px_rgba(0,183,255,0.12)]">
                      {s.title}
                    </span>
                  </h1>

                  <p className="mt-3 md:mt-4 text-[#08303E] text-base md:text-lg max-w-xl mx-auto md:mx-0 font-medium">
                    {s.subtitle}
                  </p>

                  <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-3">
                    <Link
                      href={s.ctaPrimary?.href ?? "#"}
                      className="inline-flex items-center justify-center h-[46px] md:h-[50px] px-6 rounded-[28px] font-bold text-white bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] shadow-lg shadow-cyan-500/20 active:scale-95 transition-transform"
                    >
                      {s.ctaPrimary?.label}
                    </Link>
                    <Link
                      href={s.ctaSecondary?.href ?? "#"}
                      className="inline-flex items-center justify-center h-[46px] md:h-[50px] px-6 rounded-[28px] font-semibold text-slate-900 bg-white/80 md:bg-white border border-[#00B7FF] backdrop-blur-sm active:scale-95 transition-transform"
                    >
                      {s.ctaSecondary?.label}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Left Arrow */}
          <div className="absolute left-4 md:left-6 top-1/4 md:top-1/2 -translate-y-1/2 z-40 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
            <button
              onClick={prev}
              className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-white/90 shadow hover:bg-white flex items-center justify-center border border-slate-100 transition-colors"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0BAF9A"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18L9 12L15 6" />
              </svg>
            </button>
          </div>

          {/* Right Arrow */}
          <div className="absolute right-4 md:right-6 top-1/4 md:top-1/2 -translate-y-1/2 z-40 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
            <button
              onClick={next}
              className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-white/90 shadow hover:bg-white flex items-center justify-center border border-slate-100 transition-colors"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0BAF9A"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18L15 12L9 6" />
              </svg>
            </button>
          </div>

          {/* Indicators */}
          <div className="absolute left-1/2 transform -translate-x-1/2 bottom-4 md:bottom-6 z-40 flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  stopAutoplay();
                  setIndex(i);
                }}
                className={`h-2.5 md:h-3 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-8 md:w-10 bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] shadow-md"
                    : "w-2.5 md:w-3 bg-slate-400/50 hover:bg-slate-400"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
