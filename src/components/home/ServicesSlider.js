"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function ServicesSlider({ services = [] }) {
  const items = services;
  const INTERVAL_MS = 3000;
  const itemCount = items.length;
  const [index, setIndex] = useState(0);
  const [itemWidth, setItemWidth] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [windowWidth, setWindowWidth] = useState(1200);
  const viewportRef = useRef(null);
  const timerRef = useRef(null);
  const startX = useRef(null);
  const deltaX = useRef(0);

  function getVisibleCount(width) {
    if (width >= 1280) return 3;
    if (width >= 768) return 2;
    return 1;
  }

  useEffect(() => {
    setWindowWidth(window.innerWidth);
    function measure() {
      if (!viewportRef.current) return;
      const viewportWidth = viewportRef.current.clientWidth;
      const vw = window.innerWidth;
      setWindowWidth(vw);
      const visible = getVisibleCount(vw);
      setVisibleCount(visible);
      const sideMargin = visible === 1 ? 10 : 12;
      const totalMarginSpace =
        (visible - 1) * (sideMargin * 2) + sideMargin * 2;
      const calculated = Math.floor(
        (viewportWidth - totalMarginSpace) / visible
      );
      const cardWidth = Math.max(220, calculated);
      setItemWidth(cardWidth);
      setIndex((currentIdx) => {
        const maxScrollIndex = Math.max(0, itemCount - visible);
        return Math.min(currentIdx, maxScrollIndex);
      });
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [itemCount]);

  useEffect(() => {
    if (!itemWidth) return;
    startAuto();
    return stopAuto;
  }, [itemWidth, visibleCount]);

  function stopAuto() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }
  function startAuto() {
    stopAuto();
    const maxScrollIndex = Math.max(0, itemCount - visibleCount);
    timerRef.current = setInterval(() => {
      setIndex((s) => {
        const nextIdx = s + 1;
        if (nextIdx > maxScrollIndex) return 0;
        return nextIdx;
      });
    }, INTERVAL_MS);
  }
  function next() {
    stopAuto();
    const maxScrollIndex = Math.max(0, itemCount - visibleCount);
    setIndex((s) => (s + 1 > maxScrollIndex ? 0 : s + 1));
    startAuto();
  }
  function prev() {
    stopAuto();
    const maxScrollIndex = Math.max(0, itemCount - visibleCount);
    setIndex((s) => (s - 1 < 0 ? maxScrollIndex : s - 1));
    startAuto();
  }
  function onTouchStart(e) {
    stopAuto();
    startX.current = e.touches[0].clientX;
    deltaX.current = 0;
  }
  function onTouchMove(e) {
    if (startX.current == null) return;
    deltaX.current = e.touches[0].clientX - startX.current;
  }
  function onTouchEnd() {
    if (startX.current == null) return;
    if (deltaX.current > 40) prev();
    else if (deltaX.current < -40) next();
    else startAuto();
    startX.current = null;
    deltaX.current = 0;
  }

  const sideMargin = visibleCount === 1 ? 10 : 12;
  const cardOuter = itemWidth + sideMargin * 2;
  const translate = -index * cardOuter;
  const centerOffset = Math.floor(visibleCount / 2);
  const centerIndex = index + centerOffset;
  const centerScale =
    windowWidth >= 1280 ? 1.07 : windowWidth >= 768 ? 1.04 : 1.02;
  const trackWidth = itemCount * cardOuter;

  return (
    <section className="w-full mx-auto px-2 md:px-6 py-12 font-sans">
      <div className="flex justify-center mb-4">
        <div className="relative z-10">
          <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400/30 via-white/10 to-yellow-400/30 rounded-full blur-2xl opacity-100"></div>
          <div className="relative bg-white rounded-full px-8 md:px-12 py-4 shadow-sm">
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight text-center">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                Expert Services
              </span>
            </h2>
          </div>
        </div>
      </div>

      <div
        className="relative"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <button
          aria-label="Previous"
          onClick={prev}
          className="absolute left-2 md:left-4 lg:left-4 top-1/2 -translate-y-1/2 z-50 w-10 h-10 md:w-14 md:h-14 rounded-full bg-white/90 shadow-lg flex items-center justify-center transition hover:scale-105 active:scale-95"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="w-4 h-4 md:w-5 md:h-5"
          >
            <path
              d="M15 18l-6-6 6-6"
              stroke="#009EDB"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          aria-label="Next"
          onClick={next}
          className="absolute right-2 md:right-4 lg:right-4 top-1/2 -translate-y-1/2 z-50 w-10 h-10 md:w-14 md:h-14 rounded-full bg-white/90 shadow-lg flex items-center justify-center transition hover:scale-105 active:scale-95"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="w-4 h-4 md:w-5 md:h-5"
          >
            <path
              d="M9 6l6 6-6 6"
              stroke="#009EDB"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="px-1 md:px-4 overflow-hidden">
          <div ref={viewportRef} className="pt-12 pb-24">
            <div
              className="flex items-center transition-transform duration-500 ease-[cubic-bezier(.2,.9,.2,1)]"
              style={{
                width: `${trackWidth}px`,
                transform: `translateX(${translate}px)`,
              }}
            >
              {items.map((it, i) => {
                const isCenter = i === centerIndex;
                return (
                  <div
                    key={i}
                    style={{
                      width: `${itemWidth}px`,
                      margin: `0 ${sideMargin}px`,
                    }}
                  >
                    <div
                      className="rounded-3xl p-5 md:p-8 h-full transition-transform duration-500 hover:shadow-2xl"
                      style={{
                        transform: `scale(${isCenter ? centerScale : 0.96})`,
                        zIndex: isCenter ? 20 : 1,
                        position: "relative",
                        background:
                          "linear-gradient(180deg,#ffffff 0%,#fefcf8 100%), radial-gradient(260px 160px at 12% 8%, rgba(0,183,255,0.18), transparent 45%), radial-gradient(260px 160px at 88% 92%, rgba(255,209,102,0.55), transparent 40%), radial-gradient(220px 120px at 10% 10%, rgba(0,183,255,0.22), transparent 30%), radial-gradient(220px 120px at 90% 90%, rgba(255,209,102,0.42), transparent 30%)",
                        boxShadow: isCenter
                          ? "0 22px 60px rgba(0,183,255,0.18), 0 10px 30px rgba(255,209,102,0.26)"
                          : "0 10px 28px rgba(0,183,255,0.12), 0 6px 18px rgba(255,209,102,0.20)",
                        border: "1px solid rgba(255,255,255,0.6)",
                      }}
                    >
                      <div className="w-full flex flex-col items-center text-center">
                        <div
                          className="rounded-full overflow-hidden mb-4 ring-4 ring-white shadow-md relative"
                          style={{
                            width: `${itemWidth * 0.55}px`,
                            height: `${itemWidth * 0.55}px`,
                          }}
                        >
                          <Image
                            src={it.image}
                            alt={it.imageAlt || it.title}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-[#082F3E]">
                          {it.title}
                        </h3>
                        <p className="mt-3 text-sm md:text-base leading-relaxed text-slate-700 line-clamp-3">
                          {it.excerpt}
                        </p>
                        <div className="mt-4 flex gap-2 md:gap-3 flex-wrap justify-center">
                          <Link
                            href={`/services/${it.slug}`}
                            className="inline-flex items-center justify-center h-9 md:h-10 px-4 md:px-5 rounded-full bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] text-white text-sm md:text-base font-semibold shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
                          >
                            Learn More
                          </Link>
                          <Link
                            href="https://wa.me/918999730030"
                            className="inline-flex items-center justify-center h-9 md:h-10 px-4 md:px-5 rounded-full font-semibold text-slate-900 bg-white border border-[#00B7FF] shadow-[0_0px_24px_rgba(17,202,183,0.30)] transition-all hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
                          >
                            Book
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center -mt-6 relative z-30">
        <Link
          href="/services"
          className="inline-flex items-center justify-center h-[50px] px-7 rounded-[28px] font-semibold text-slate-900 bg-white border border-[#00B7FF] shadow-[0_0px_24px_rgba(17,202,183,0.30)] transition-all hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
        >
          View All Services
        </Link>
      </div>
    </section>
  );
}
