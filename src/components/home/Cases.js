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

  // 1. New State for Dynamic Container Height
  const [trackHeight, setTrackHeight] = useState("auto");

  // 2. Refs to store all DOM elements for cards to measure them
  const cardRefs = useRef([]);

  const [arrowTopPos, setArrowTopPos] = useState(150);
  const viewportRef = useRef(null);
  const timerRef = useRef(null);
  const startX = useRef(null);
  const deltaX = useRef(0);

  function getVisibleCount(width) {
    if (width >= 1280) return 3;
    if (width >= 768) return 2;
    return 1;
  }

  // Helper to measure active card height
  const updateHeight = (currentIdx, visible) => {
    // Only apply dynamic height on mobile (1 card visible)
    if (visible === 1 && cardRefs.current[currentIdx]) {
      const activeCardHeight = cardRefs.current[currentIdx].clientHeight;
      // Add 64px buffer for the py-8 padding (32px top + 32px bottom)
      setTrackHeight(`${activeCardHeight + 64}px`);
    } else {
      // On desktop, let CSS handle it naturally
      setTrackHeight("auto");
    }
  };

  useEffect(() => {
    setWindowWidth(window.innerWidth);
    function measure() {
      if (!viewportRef.current) return;
      const viewportWidth = viewportRef.current.clientWidth;
      const vw = window.innerWidth;
      setWindowWidth(vw);
      const visible = getVisibleCount(vw);
      setVisibleCount(visible);

      const sideMargin = visible === 1 ? 12 : 12;
      const totalMarginSpace =
        (visible - 1) * (sideMargin * 2) + sideMargin * 2;
      const calculated = Math.floor(
        (viewportWidth - totalMarginSpace) / visible
      );
      const cardWidth = Math.max(220, calculated);
      setItemWidth(cardWidth);

      // Arrow position estimation
      const estimatedImgHeight = cardWidth * 0.7;
      setArrowTopPos(32 + estimatedImgHeight / 2);

      setIndex((currentIdx) => {
        const maxScrollIndex = Math.max(0, itemCount - visible);
        const newIndex = Math.min(currentIdx, maxScrollIndex);

        // Update height immediately on resize
        // We use a small timeout to let the DOM render the new width first
        setTimeout(() => updateHeight(newIndex, visible), 50);
        return newIndex;
      });
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [itemCount]);

  // Update height whenever index changes (slider moves)
  useEffect(() => {
    if (!itemWidth) return;

    // Update height for the new slide
    updateHeight(index, visibleCount);

    startAuto();
    return stopAuto;
  }, [index, itemWidth, visibleCount]); // Added index dependency to trigger height change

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

  const sideMargin = visibleCount === 1 ? 12 : 12;
  const cardOuter = itemWidth + sideMargin * 2;
  const translate = -index * cardOuter;
  const centerOffset = Math.floor(visibleCount / 2);
  const centerIndex = index + centerOffset;
  const trackWidth = itemCount * cardOuter;

  return (
    <section className="w-full mx-auto px-0 md:px-6 py-12 font-sans bg-white">
      <div className="flex justify-center mb-8 px-4">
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
        className="relative px-0"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <button
          aria-label="Previous"
          onClick={prev}
          style={{ top: `${arrowTopPos}px` }}
          className="absolute left-4 md:-left-4 -translate-y-1/2 z-50 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/95 shadow-lg flex items-center justify-center transition hover:scale-105 active:scale-95 text-[#009EDB]"
        >
          <svg
            className="w-4 h-4 md:w-5 md:h-5"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M15 18l-6-6 6-6"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          aria-label="Next"
          onClick={next}
          style={{ top: `${arrowTopPos}px` }}
          className="absolute right-4 md:-right-4 -translate-y-1/2 z-50 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/95 shadow-lg flex items-center justify-center transition hover:scale-105 active:scale-95 text-[#009EDB]"
        >
          <svg
            className="w-4 h-4 md:w-5 md:h-5"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M9 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* 3. CONTAINER HEIGHT ANIMATION 
           - 'height' style is controlled by state
           - transition-[height] makes it slide smoothly
        */}
        <div
          className="overflow-hidden w-full transition-[height] duration-300 ease-in-out"
          style={{ height: trackHeight }}
        >
          <div ref={viewportRef} className="py-8 w-full h-full">
            <div
              className="flex items-start transition-transform duration-500 ease-[cubic-bezier(.2,.9,.2,1)]"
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
                    // 4. Attach Ref here
                    ref={(el) => (cardRefs.current[i] = el)}
                    style={{
                      width: `${itemWidth}px`,
                      margin: `0 ${sideMargin}px`,
                    }}
                  >
                    <div
                      className="rounded-3xl h-auto transition-all duration-500 overflow-hidden flex flex-col bg-white"
                      style={{
                        transform: `scale(1)`,
                        opacity: isCenter ? 1 : 0.95,
                        zIndex: isCenter ? 20 : 1,
                        position: "relative",
                        boxShadow:
                          "0 10px 30px -10px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.05)",
                        border: "1px solid rgba(240,240,240,1)",
                      }}
                    >
                      <div className="w-full relative bg-slate-100 flex-shrink-0">
                        {/* 5. IMAGE:
                          I removed the max-h constraint for mobile so the button moves naturally 
                          based on image height. I kept the limit for desktop (md:max-h).
                        */}
                        <Image
                          src={it.image}
                          alt={it.title}
                          width={0}
                          height={0}
                          sizes="100vw"
                          className="w-full h-auto md:max-h-[450px] object-cover"
                          unoptimized
                        />
                      </div>

                      <div className="flex flex-col items-center text-center p-6 pt-8 flex-grow">
                        <h3 className="text-lg md:text-xl font-bold text-[#082F3E] mb-3 leading-tight">
                          {it.title}
                        </h3>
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

      <div className="flex justify-center mt-5 relative z-30 px-4">
        <Link
          href="/cases"
          className="inline-flex items-center justify-center h-[50px] px-8 rounded-[28px] font-semibold text-slate-900 bg-white border border-[#00B7FF] shadow-[0_0px_24px_rgba(17,202,183,0.25)] transition-all active:scale-95"
        >
          View All Cases
        </Link>
      </div>
    </section>
  );
}
