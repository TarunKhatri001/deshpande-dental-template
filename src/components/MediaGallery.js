"use client";
import React, { useState, useEffect } from "react";
import { Maximize2, X, EyeOff } from "lucide-react";

export default function MediaGallery({ items, asSlider = true }) {
  const [lightbox, setLightbox] = useState({ isOpen: false, item: null });

  // If no items, return nothing
  if (!items || items.length === 0) return null;

  // Lightbox Handlers
  const openLightbox = (item) => {
    // Only open lightbox for images
    if (item.type === "video") return;
    setLightbox({ isOpen: true, item });
  };

  const closeLightbox = () => {
    setLightbox({ isOpen: false, item: null });
  };

  // Keyboard support for Lightbox (Escape key)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && lightbox.isOpen) {
        closeLightbox();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [lightbox.isOpen]);

  return (
    <div className="mt-12 w-full">
      {/* Header */}
      <div className="flex justify-center w-full px-4 mb-10 md:mb-16">
        <div className="relative z-10 max-w-full">
          <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400/30 via-white/10 to-yellow-400/30 rounded-full blur-2xl opacity-100"></div>
          <div className="relative bg-white rounded-full px-8 md:px-12 py-4 shadow-sm">
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight text-center whitespace-nowrap">
              Media{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                Gallery
              </span>
            </h2>
          </div>
        </div>
      </div>

      {/* --- CONTENT CONTAINER --- */}
      {/* Conditional Layout:
          - Slider: flex, overflow-x-auto, snap-x
          - Grid: grid, grid-cols (responsive)
      */}
      <div
        className={`
          w-full px-4 md:px-12 pb-12
          ${
            asSlider
              ? "flex gap-6 md:gap-8 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
              : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          }
        `}
      >
        {items.map((item, index) => (
          <div
            key={index}
            onClick={
              item.type !== "video" ? () => openLightbox(item) : undefined
            }
            className={`
              group relative bg-slate-100 rounded-[2rem] overflow-hidden 
              shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200 
              
              /* Sizing Logic */
              ${
                asSlider
                  ? "min-w-[85vw] md:min-w-[500px] snap-center" // Slider Item Size
                  : "w-full" // Grid Item Size
              }

              /* Height consistency */
              ${
                item.type !== "video"
                  ? "cursor-pointer h-[300px] md:h-[350px]"
                  : "h-[300px] md:h-[350px]"
              }
            `}
          >
            {item.type === "video" ? (
              <video
                controls
                className="w-full h-full object-cover"
                poster={item.thumbnail}
                preload="metadata"
                playsInline
                muted
                loop
              >
                <source src={item.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <div className="w-full h-full relative">
                {/* Image */}
                <img
                  src={item.src}
                  alt={item.alt || `Gallery item ${index + 1}`}
                  loading="lazy"
                  className={`
                    w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105
                    ${item.isSensitive ? "blur-md scale-105" : ""}
                  `}
                />

                {/* Sensitive Content Overlay */}
                {item.isSensitive && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px] z-10 p-4 text-center">
                    <EyeOff className="text-white w-8 h-8 mb-2 opacity-90" />
                    <span className="text-white font-bold text-sm md:text-base tracking-wide shadow-black drop-shadow-md">
                      Sensitive Content
                    </span>
                    <span className="text-white/80 text-xs mt-1">
                      Click to reveal
                    </span>
                  </div>
                )}

                {/* Zoom Icon (Show if NOT sensitive) */}
                {!item.isSensitive && (
                  <div className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-98 bg-white border border-[#00B7FF] text-[#00B7FF] shadow-[0_0px_24px_rgba(17,202,183,0.30)] hover:bg-slate-50 opacity-0 group-hover:opacity-100 z-20">
                    <Maximize2 size={20} />
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox Overlay */}
      <div
        className={`fixed inset-0 z-[2000] bg-[#111827]/95 backdrop-blur-[10px] flex justify-center items-center transition-opacity duration-300 ${
          lightbox.isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
      >
        {/* Close Button */}
        <button
          onClick={closeLightbox}
          className="
            absolute top-5 right-5 w-[50px] h-[50px] rounded-full cursor-pointer flex items-center justify-center z-30
            transition-all duration-300 hover:rotate-90 active:scale-98
            bg-white border border-[#00B7FF] text-slate-900 shadow-[0_0px_24px_rgba(17,202,183,0.30)] hover:bg-slate-50
          "
        >
          <X size={24} />
        </button>

        {/* Lightbox Content */}
        <div
          className={`
            relative overflow-hidden bg-black flex flex-col items-center justify-center
            transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]
            max-w-[95vw] max-h-[95vh] rounded-xl scale-100
            border border-[#00B7FF]/30 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]
            ${!lightbox.isOpen ? "scale-90 opacity-0" : "opacity-100"}
          `}
        >
          {lightbox.item && (
            <>
              <img
                src={lightbox.item.src}
                alt={lightbox.item.alt || "Gallery Image"}
                className="block max-w-full h-auto md:h-[85vh] w-auto object-contain"
              />
              {lightbox.item.alt && (
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent text-white p-5 text-center pointer-events-none">
                  <h3 className="m-0 text-xl font-semibold">
                    {lightbox.item.alt}
                  </h3>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
