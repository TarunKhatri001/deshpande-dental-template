import React from "react";
import Link from "next/link";
import Image from "next/image";
import websiteData from "@/data/websiteData.json";

export const metadata = {
  title: `Our Dental Treatment Cases | Deshpande Dental Care`,
  description:
    "Browse real dental treatment cases and smile transformations by Dr. Varun Deshpande. See before-and-after results and treatment options.",
  keywords:
    "Dental Case Studies, Dental Cases, Before and After, Smile Transformations, Dental Implant Cases, Full Mouth Rehabilitation, Dental Crowns",
};

export default function CasesPage() {
  const cases = websiteData.cases || [];

  return (
    <section className="w-full mx-auto px-6 py-12 pb-20 font-sans bg-white">
      <div className="flex justify-center mb-12 md:mb-16">
        <div className="relative z-10">
          <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400/30 via-white/10 to-yellow-400/30 rounded-full blur-2xl opacity-100"></div>
          <div className="relative bg-white rounded-full px-8 md:px-12 py-3 md:py-4 shadow-sm text-center">
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                Cases
              </span>
            </h2>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-8">
        {cases.map((caseItem) => (
          <article
            key={caseItem.slug}
            className="group flex flex-col w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] rounded-[2rem] border border-slate-100 shadow-lg overflow-hidden"
          >
            <div className="h-64 w-full overflow-hidden relative bg-slate-100">
              <Image
                src={caseItem.image}
                alt={caseItem.imageAlt || caseItem.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                unoptimized
              />
            </div>
            <div className="p-8 flex flex-col items-center text-center">
              <h3 className="text-xl font-bold text-[#082F3E] mb-3">
                {caseItem.title}
              </h3>
              <p className="text-slate-600 text-sm mb-6 line-clamp-2">
                {caseItem.text || "View case images"}
              </p>
              <Link
                href={`/cases/${caseItem.slug}`}
                className="inline-flex items-center justify-center h-10 px-6 rounded-full bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] text-white font-semibold text-sm shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                View Case
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}