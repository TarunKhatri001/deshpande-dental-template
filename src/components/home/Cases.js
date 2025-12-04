"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Cases({ openCase, cases = [] }) {
  const items = cases;
  const INTERVAL_MS = 2000;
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
      const sideMargin = visible === 1 ? 24 : 12;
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
    setIndex((s) => {
      const nextIdx = s + 1;
      if (nextIdx > maxScrollIndex) return 0;
      return nextIdx;
    });
    startAuto();
  }
  function prev() {
    stopAuto();
    const maxScrollIndex = Math.max(0, itemCount - visibleCount);
    setIndex((s) => {
      const prevIdx = s - 1;
      if (prevIdx < 0) return maxScrollIndex;
      return prevIdx;
    });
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

  const sideMargin = visibleCount === 1 ? 24 : 12;
  const cardOuter = itemWidth + sideMargin * 2;
  const translate = -index * cardOuter;
  const centerOffset = Math.floor(visibleCount / 2);
  const centerIndex = index + centerOffset;
  const trackWidth = itemCount * cardOuter;

  return (
    <section className="w-full mx-auto px-6 py-12 font-sans bg-white">
      <div className="flex justify-center mb-8">
        <div className="relative z-10">
          <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400/30 via-white/10 to-yellow-400/30 rounded-full blur-2xl opacity-100"></div>
          <div className="relative bg-white rounded-full px-12 py-4 shadow-sm">
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight text-center">
              {openCase ? "More " : "Our "}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                Cases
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
          className="absolute left-2 md:-left-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/90 shadow-lg flex items-center justify-center transition hover:scale-105 active:scale-95"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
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
          className="absolute right-2 md:-right-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/90 shadow-lg flex items-center justify-center transition hover:scale-105 active:scale-95"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 6l6 6-6 6"
              stroke="#009EDB"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="px-4 overflow-hidden">
          <div ref={viewportRef} className="py-8">
            <div
              className="flex items-stretch transition-transform duration-500 ease-[cubic-bezier(.2,.9,.2,1)]"
              style={{
                width: `${trackWidth}px`,
                transform: `translateX(${translate}px)`,
              }}
            >
              {items.map((it, i) => {
                if (openCase && it.slug == openCase) return;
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
                      className="rounded-3xl h-full transition-all duration-500 overflow-hidden flex flex-col"
                      style={{
                        transform: `scale(1)`,
                        opacity: isCenter ? 1 : 0.95,
                        zIndex: isCenter ? 20 : 1,
                        position: "relative",
                        // ORIGINAL STYLE RESTORED
                        background:
                          "linear-gradient(180deg,#ffffff 0%,#fefcf8 100%), radial-gradient(260px 160px at 12% 8%, rgba(0,183,255,0.18), transparent 45%), radial-gradient(260px 160px at 88% 92%, rgba(255,209,102,0.55), transparent 40%), radial-gradient(220px 120px at 10% 10%, rgba(0,183,255,0.22), transparent 30%), radial-gradient(220px 120px at 90% 90%, rgba(255,209,102,0.42), transparent 30%)",
                        boxShadow:
                          "0 10px 28px rgba(0,183,255,0.12), 0 6px 18px rgba(255,209,102,0.20)",
                        border: "1px solid rgba(255,255,255,0.6)",
                      }}
                    >
                      <div className="w-full h-48 md:h-80 relative bg-slate-100 flex-shrink-0">
                        <Image
                          src={it.image}
                          alt={it.title}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      <div className="flex flex-col items-center text-center p-6 flex-grow">
                        <h3 className="text-xl font-bold text-[#082F3E] mb-3">
                          {it.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-600 mb-6 flex-grow">
                          {it.text}
                        </p>
                        <Link
                          href={`/cases/${it.slug}`}
                          className="inline-flex items-center justify-center h-10 px-6 rounded-full bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] text-white font-semibold text-sm shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
                        >
                          Learn More
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
