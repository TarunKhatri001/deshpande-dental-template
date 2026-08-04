import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Branches({ branches = [], city = "" }) {
  return (
    <section className="w-full pb-12 pt-16 px-6 bg-white font-sans">
      <div className="max-w-7xl mx-auto">
        {/* --- Header Start: Matches AdvancedMachines & Blog Style --- */}
        <div className="flex justify-center mb-16">
          <div className="relative z-10">
            <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400/30 via-white/10 to-yellow-400/30 rounded-full blur-2xl opacity-100"></div>
            <div className="relative bg-white rounded-full px-12 py-4 shadow-sm text-center">
              <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight">
                {branches.length} Branches{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                  in {city}
                </span>
              </h2>
            </div>
          </div>
        </div>
        {/* --- Header End --- */}

        <div className="flex flex-wrap justify-center gap-8 mb-16">
          {branches.map((branch) => (
            <article
              key={branch.slug}
              className="group flex flex-col w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] rounded-3xl overflow-hidden transition-all duration-500 bg-white"
              style={{
                boxShadow:
                  "0 8px 20px rgba(0,183,255,0.1), 0 4px 12px rgba(0,0,0,0.05)",
                border: "1px solid rgba(240,240,240,1)",
              }}
            >
              <div className="h-64 w-full overflow-hidden relative bg-slate-100">
                <Image
                  src={branch.image}
                  alt={branch.imageAlt || branch.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  unoptimized
                />
              </div>
              <div className="p-8 flex flex-col flex-grow items-center text-center">
                <h3
                  className="text-xl font-bold text-[#082F3E] mb-3"
                  style={{ whiteSpace: "pre-line" }}
                >
                  {branch.title.replace("(", "\n(")}
                </h3>
                <p className="text-slate-600 text-sm mb-6 line-clamp-3">
                  {branch.excerpt}
                </p>
                <Link
                  href={`/branches/${branch.slug}`}
                  className="inline-flex items-center justify-center h-10 px-6 rounded-full bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] text-white font-semibold text-sm shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
                >
                  Learn More
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}