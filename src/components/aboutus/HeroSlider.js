"use client";
import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const HeroSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Dental Clinic Themed Images
  const images = [
    {
      id: 1,
      url: "/assets/jule-solapur/20220628084242_IMG_1076.jpg",
    },
    {
      id: 2,
      url: "/assets/jule-solapur/IMG-20220629-WA0020.jpg",
    },
    {
      id: 3,
      url: "/assets/jule-solapur/20220628195527_IMG_1239.jpg",
    },
    {
      id: 4,
      url: "/assets/jule-solapur/IMG-20220629-WA0003.jpg",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-white flex justify-center p-8 font-sans">
      <div className="relative w-full  h-[350px] sm:h-[400px] md:h-[500px] group/container">
        {/* Shadow Layer */}
        <div className="absolute inset-0 rounded-[26px] shadow-[0_0px_40px_rgba(17,202,183,0.35)] pointer-events-none" />

        {/* Shadow Mask/Blocker */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] max-w-[600px] h-[100px] sm:h-[140px] bg-[linear-gradient(90deg,transparent_0%,white_20%,white_80%,transparent_100%)] translate-y-1/2 z-0" />

        {/* Main Card Container */}
        <div className="relative w-full h-full rounded-[26px] p-[2px] bg-gradient-to-br from-[#00B7FF] via-[#7EE7FF] to-[#11CAB7] overflow-hidden z-10">
          <div className="relative w-full h-full bg-white rounded-[24px] overflow-hidden">
            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 rounded-full bg-white/80 backdrop-blur-md text-[#00B7FF] transition-all duration-300 shadow-lg hover:scale-110 opacity-100 md:opacity-100"
            >
              <ChevronLeft className="w-5 h-5 sm:w-7 sm:h-7" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 rounded-full bg-white/80 backdrop-blur-md text-[#00B7FF] transition-all duration-300 hover:scale-110 shadow-lg opacity-100 md:opacity-100"
            >
              <ChevronRight className="w-5 h-5 sm:w-7 sm:h-7" />
            </button>

            {/* Slider Background */}
            <div className="absolute inset-0 z-0 bg-gray-100">
              {images.map((img, index) => (
                <div
                  key={img.id}
                  className={`absolute inset-0 transition-all duration-1000 ease-in-out transform
                    ${
                      index === currentIndex
                        ? "opacity-100 scale-100 z-10"
                        : "opacity-0 scale-110 z-0"
                    }`}
                >
                  <img
                    src={img.url}
                    alt={`Slide ${index + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[6000ms] ease-linear
                      ${index === currentIndex ? "scale-110" : "scale-100"}`}
                  />
                </div>
              ))}
            </div>

            <div className="absolute top-4 sm:top-6 right-4 sm:right-6 z-20 flex space-x-1.5 sm:space-x-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 shadow-sm
                    ${
                      idx === currentIndex
                        ? "bg-[#00B7FF] w-6 sm:w-8"
                        : "bg-gray-300 hover:bg-[#00B7FF]/50 w-1.5 sm:w-2"
                    }`}
                />
              ))}
            </div>

            <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-10">
              <span className="bg-white/90 backdrop-blur-sm text-[#00B7FF] px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-[10px] sm:text-xs uppercase tracking-widest font-bold shadow-sm">
                Trusted in Solapur
              </span>
            </div>
          </div>

          {/* "About Us" Curve */}
          <div className="absolute bottom-[-2px] left-1/2 -translate-x-1/2 z-40 w-[280px] h-[100px] sm:w-[400px] sm:h-[140px] flex justify-center items-end pointer-events-none">
            <svg width="0" height="0" className="absolute">
              <defs>
                <linearGradient
                  id="curveFillGradient"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#FFF5D6" />
                  <stop offset="100%" stopColor="#FFFFFF" />
                </linearGradient>
                {/* Gradient for the border/stroke matching the container */}
                <linearGradient
                  id="curveBorderGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#00B7FF" />
                  <stop offset="50%" stopColor="#7EE7FF" />
                  <stop offset="100%" stopColor="#11CAB7" />
                </linearGradient>
              </defs>
            </svg>

            <svg
              viewBox="0 0 400 140"
              className="absolute bottom-0 w-full h-full transition-all duration-300 scale-105 origin-bottom pointer-events-auto overflow-visible"
              preserveAspectRatio="none"
              style={{
                fill: "url(#curveFillGradient)",
                filter: "drop-shadow(0px -8px 16px rgba(0, 183, 255, 0.25))",
              }}
            >
              <path
                d="M0,140 C40,140 60,30 200,30 C340,30 360,140 400,140 V140 H0 Z"
                stroke="url(#curveBorderGradient)"
                strokeWidth="2"
              />
            </svg>

            <div className="relative z-10 flex flex-col items-center justify-end pb-4 sm:pb-6 h-full w-full cursor-pointer pointer-events-auto">
              <h2 className="text-xl sm:text-3xl font-extrabold uppercase tracking-widest bg-gradient-to-r from-[#0EA5E9] via-[#11CAB7] to-[#065F46] bg-clip-text text-transparent drop-shadow-sm">
                About Us
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;
