"use client";
import React, { useState, useEffect, useRef } from "react";
import { Maximize2, X, EyeOff } from "lucide-react";

// --- IMPORT DATA ---
import websiteData from "@/data/websiteData.json";

const Gallery = () => {
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState({ isOpen: false, item: null });
  const videoRef = useRef(null);

  // --- PREPARE DATA ---
  const galleryItems = (websiteData.gallery || []).map((item, index) => ({
    ...item,
    id: index,
  }));

  // --- FILTER LOGIC ---
  const filteredItems = galleryItems.filter((item) => {
    // 1. Show everything if filter is 'all'
    if (filter === "all") return true;

    // 2. SPECIAL CASE: If filter is 'video', show ALL items with type="video"
    // regardless of what their category is (cases, clinic, etc.)
    if (filter === "video") return item.type === "video";

    // 3. Standard Case: Match the category exactly
    return item.category === filter;
  });

  // Lightbox Handlers
  const openLightbox = (item) => {
    if (item.type === "video") return;
    setLightbox({ isOpen: true, item });
  };

  const closeLightbox = () => {
    setLightbox({ isOpen: false, item: null });
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && lightbox.isOpen) {
        closeLightbox();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [lightbox.isOpen]);

  const FilterButton = ({ label, value }) => (
    <button
      onClick={() => setFilter(value)}
      className={`
      inline-flex items-center justify-center rounded-full font-semibold cursor-pointer
      transition-all duration-200 active:scale-95
      h-9 md:h-10 px-4 md:px-5 text-sm md:text-base whitespace-nowrap
      ${
        filter === value
          ? "bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] text-white shadow-md"
          : "bg-white border border-[#00B7FF] text-slate-700 shadow-sm"
      }
    `}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen px-4 md:px-12 py-12 md:py-16 bg-white overflow-hidden">
      {/* Header */}
      <div className="flex justify-center mb-8 md:mb-12">
        <div className="relative z-10">
          <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400/30 via-white/10 to-yellow-400/30 rounded-full blur-2xl opacity-100"></div>
          <div className="relative bg-white rounded-full px-8 md:px-12 py-3 md:py-4 shadow-sm text-center">
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight">
              Media{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                Gallery
              </span>
            </h2>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <section className="max-w-[1400px] mx-auto mb-[60px] md:px-8">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-[15px] mb-8 md:mb-[50px] px-1 md:px-5">
          <FilterButton label="Show All" value="all" />
          <FilterButton label="Cases" value="cases" />
          <FilterButton label="Clinic" value="clinics" />
          <FilterButton label="Technology" value="machines" />
          <FilterButton label="Videos" value="video" />
          <FilterButton label="Team" value="team" />
          <FilterButton label="X-ray" value="xray" />
          <FilterButton label="Journal" value="journals" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-6 md:gap-[30px]">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={
                item.type !== "video" ? () => openLightbox(item) : undefined
              }
              className="
                group relative rounded-[24px] overflow-hidden 
                h-[250px] md:h-[350px]
                bg-white
                shadow-[0_4px_15px_rgba(0,0,0,0.05)] border border-slate-100
                transition-all duration-300 ease-out
                hover:shadow-[0_15px_30px_rgba(0,0,0,0.10)]
                animate-fadeIn cursor-pointer
              "
            >
              <div className="w-full h-full relative overflow-hidden bg-gray-100">
                {/* --- VIDEO HANDLING --- */}
                {item.type === "video" ? (
                  <video
                    ref={videoRef}
                    src={item.src}
                    className="w-full h-full object-cover"
                    controls
                    playsInline
                    muted
                    loop
                  />
                ) : (
                  <>
                    {/* --- IMAGE HANDLING --- */}
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className={`
                        w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105
                        ${item.isSensitive ? "blur-md scale-105" : ""} 
                      `}
                    />

                    {/* --- SENSITIVE OVERLAY --- */}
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
                  </>
                )}

                {/* Zoom Icon (Only show if NOT video and NOT sensitive overlay) */}
                {item.type !== "video" && !item.isSensitive && (
                  <div className="absolute top-4 right-4 md:top-5 md:right-5 w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-98 bg-white border border-[#00B7FF] text-[#00B7FF] shadow-[0_0px_24px_rgba(17,202,183,0.30)] hover:bg-slate-50 z-20">
                    <Maximize2 size={20} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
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

        {/* Content Container */}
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
                alt={lightbox.item.alt}
                className="block max-w-full h-auto md:h-[85vh] w-auto object-contain"
              />
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent text-white p-5 text-center pointer-events-none">
                <h3 className="m-0 text-xl font-semibold">
                  {lightbox.item.alt}
                </h3>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
