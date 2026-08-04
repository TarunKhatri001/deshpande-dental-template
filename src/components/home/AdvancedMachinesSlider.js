"use client";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

export default function AdvancedMachinesSlider({ machines }) {
  const INTERVAL_MS = 3000;
  const itemCount = machines.length;

  const [index, setIndex] = useState(0);
  const [itemWidth, setItemWidth] = useState(300);
  const [viewportWidth, setViewportWidth] = useState(1200);
  const [visibleCount, setVisibleCount] = useState(3);

  // Ref to track visibleCount without triggering re-renders or changing hook dependencies
  const visibleCountRef = useRef(3);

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
    function measure() {
      if (!viewportRef.current) return;
      const vw = viewportRef.current.clientWidth;
      setViewportWidth(vw);

      const visible = getVisibleCount(window.innerWidth);
      setVisibleCount(visible);
      visibleCountRef.current = visible; // Update the ref immediately

      let calculated;
      if (visible === 1) {
        calculated = Math.floor(vw * 0.85);
      } else {
        const sideMargin = 16;
        const totalMarginSpace = visible * (sideMargin * 2);
        calculated = Math.floor((vw - totalMarginSpace) / visible);
      }

      setItemWidth(calculated);

      setIndex((currentIdx) => {
        return Math.min(currentIdx, itemCount - 1);
      });
    }

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [itemCount]);

  useEffect(() => {
    startAuto();
    return stopAuto;
  }, [index]); // Dependency array reverted to [index] to fix the HMR error

  function stopAuto() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }

  function startAuto() {
    stopAuto();
    timerRef.current = setInterval(() => {
      setIndex((s) => {
        // Access the current value from the Ref inside the interval
        const currentVisible = visibleCountRef.current;

        // Mobile Logic
        if (currentVisible === 1) {
          return (s + 1) % itemCount;
        }

        // Desktop Logic
        if (s >= itemCount - currentVisible) {
          return 0;
        }
        return s + 1;
      });
    }, INTERVAL_MS);
  }

  function next() {
    stopAuto();
    setIndex((s) => {
      if (visibleCount === 1) {
        return (s + 1) % itemCount;
      }

      if (s >= itemCount - visibleCount) {
        return 0;
      }
      return s + 1;
    });
  }

  function prev() {
    stopAuto();
    setIndex((s) => {
      if (visibleCount === 1) {
        return s - 1 < 0 ? itemCount - 1 : s - 1;
      }

      if (s - 1 < 0) {
        return Math.max(0, itemCount - visibleCount);
      }
      return s - 1;
    });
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
    const threshold = 40;
    if (deltaX.current > threshold) prev();
    else if (deltaX.current < -threshold) next();
    else startAuto();
    startX.current = null;
    deltaX.current = 0;
  }

  const margin = visibleCount === 1 ? 12 : 16;
  const cardOuter = itemWidth + margin * 2;
  const centerOffset = (viewportWidth - cardOuter) / 2;

  let translate = -index * cardOuter;

  if (visibleCount === 1) {
    translate = -index * cardOuter + centerOffset;
  }

  const trackWidth = itemCount * cardOuter;

  return (
    <section
      id="machines"
      className="w-full mx-auto px-2 md:px-12 py-16 font-sans bg-white overflow-hidden flex flex-col items-center"
    >
      <div className="flex justify-center mb-12">
        <div className="relative z-10">
          <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400/30 via-white/10 to-yellow-400/30 rounded-full blur-2xl opacity-100"></div>
          <div className="relative bg-white rounded-full px-12 py-4 shadow-sm text-center">
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight">
              Advance{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                Technology
              </span>
            </h2>
          </div>
        </div>
      </div>

      <div
        className="relative w-full"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <button
          onClick={prev}
          className="flex absolute left-2 md:-left-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white shadow-lg items-center justify-center transition hover:scale-105 active:scale-95 border border-slate-100"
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
          onClick={next}
          className="flex absolute right-2 md:-right-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white shadow-lg items-center justify-center transition hover:scale-105 active:scale-95 border border-slate-100"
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

        <div className="overflow-hidden w-full">
          <div ref={viewportRef} className="py-6 w-full">
            <div
              className="flex machines-stretch transition-transform duration-500 ease-[cubic-bezier(.2,.9,.2,1)]"
              style={{
                width: `${trackWidth}px`,
                transform: `translateX(${translate}px)`,
              }}
            >
              {machines.map((it, i) => {
                const isActive = i === index;
                return (
                  <div
                    key={i}
                    style={{
                      width: `${itemWidth}px`,
                      margin: `0 ${margin}px`,
                    }}
                  >
                    <div
                      className="rounded-3xl h-full transition-all duration-500 overflow-hidden flex flex-col bg-white"
                      style={{
                        opacity: visibleCount === 1 ? (isActive ? 1 : 0.5) : 1,
                        transform:
                          visibleCount === 1
                            ? isActive
                              ? "scale(1)"
                              : "scale(0.95)"
                            : "none",
                        boxShadow:
                          "0 8px 20px rgba(0,183,255,0.1), 0 4px 12px rgba(0,0,0,0.05)",
                        border: "1px solid rgba(240,240,240,1)",
                      }}
                    >
                      <div className="w-full h-52 md:h-72 relative bg-slate-100 flex-shrink-0">
                        <img
                          src={it.image}
                          alt={it.title}
                          loading="lazy"
                          className="object-cover w-full h-full"
                          onError={(e) => {
                            e.target.src =
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect fill='%23e2e8f0' width='600' height='400'/%3E%3C/svg%3E";
                          }}
                        />
                      </div>

                      <div className="flex flex-col items-center text-center p-5 flex-grow">
                        <h3 className="text-lg md:text-xl font-bold text-[#082F3E] mb-2 text-center">
                          {it.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-slate-600 mb-5 flex-grow line-clamp-4 text-center">
                          {it.excerpt}
                        </p>

                        <Link
                          href={`/machines/${it.slug}`}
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
