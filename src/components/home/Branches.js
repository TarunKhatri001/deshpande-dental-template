import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Branches({ branches = [] }) {
  return (
    <section className="w-full pb-12 pt-16 px-6 bg-white font-sans">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold text-[#082F3E] text-center mb-16">
          3 Branches in Solapur
        </h2>
        <div className="flex flex-wrap justify-center gap-8 mb-16">
          {branches.map((branch) => (
            <article
              key={branch.slug}
              className="group flex flex-col w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] rounded-[2rem] border border-white/60 overflow-hidden hover:-translate-y-2 transition-all shadow-lg bg-gradient-to-b from-white to-slate-50"
            >
              <div className="h-56 w-full overflow-hidden relative bg-slate-100">
                <Image
                  src={branch.image}
                  alt={branch.imageAlt || branch.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  unoptimized
                />
              </div>
              <div className="p-8 flex flex-col flex-grow items-center text-center">
                <h3 className="text-xl font-bold text-[#082F3E] mb-3">
                  {branch.title}
                </h3>
                <p className="text-slate-600 text-sm mb-6 line-clamp-3">
                  {branch.excerpt}
                </p>
                <Link
                  href={`/branches/${branch.slug}`}
                  className="inline-flex items-center justify-center h-10 px-6 rounded-full bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] text-white font-semibold text-sm shadow-md"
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
