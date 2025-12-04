"use client";
import { useState } from "react";
import { X, Maximize2 } from "lucide-react";

import websiteData from "@/data/websiteData.json";

export default function Journals() {
  const [selectedImage, setSelectedImage] = useState(null);

  const items = websiteData.journals || [];

  return (
    <>
      <div className="mt-12">
        {/* --- Header --- */}
        <div className="flex justify-center mb-16 md:mb-20">
          <div className="relative z-10">
            <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400/30 via-white/10 to-yellow-400/30 rounded-full blur-2xl opacity-100"></div>
            <div className="relative bg-white rounded-full px-12 py-4 shadow-sm">
              <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight text-center">
                Our{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                  Journals
                </span>
              </h2>
            </div>
          </div>
        </div>

        {/* --- Grid --- */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 px-8 md:px-20 pb-16 md:pb-32">
          {items.map((item, index) => (
            <div
              key={index}
              onClick={() => setSelectedImage(item)}
              className="aspect-[210/297] group relative bg-slate-100 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200 cursor-pointer"
            >
              <img
                src={item}
                alt={`Gallery item ${index + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />

              {/* --- Expand Icon --- */}
              {/* MOBILE: opacity-100 translate-y-0 (Always visible)
                  DESKTOP (md): opacity-0 translate-y-2 (Hidden until hover)
              */}
              <div
                className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full text-slate-800 shadow-lg z-10 transition-all duration-300
                  opacity-100 translate-y-0
                  md:opacity-0 md:translate-y-2 
                  md:group-hover:opacity-100 md:group-hover:translate-y-0"
              >
                <Maximize2 size={20} />
              </div>

              {/* Dark overlay: Only on desktop hover to avoid darkening mobile view permanently */}
              <div className="absolute inset-0 bg-black/0 md:group-hover:bg-black/5 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* --- Lightbox Modal --- */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-8 animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 md:top-8 md:right-8 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all z-50"
          >
            <X size={32} />
          </button>

          <img
            src={selectedImage}
            alt="Enlarged view"
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
