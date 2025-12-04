import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Hero({ data }) {
  if (!data) return null;
  const { points, title, description, badge } = data;

  return (
    <section className="relative bg-white overflow-hidden pb-6">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-2 items-start gap-12 lg:gap-16">
        {/* Left: Images */}
        <div className="relative w-full">
          <div className="relative w-[90%] sm:w-[88%] rounded-[26px] p-[2px] bg-gradient-to-br from-[#00B7FF] via-[#7EE7FF] to-[#11CAB7] shadow-[0_12px_35px_rgba(17,202,183,0.25)]">
            <div className="rounded-[24px] overflow-hidden relative h-[280px] sm:h-[380px]">
              <Image
                src={
                  data.image1 ||
                  "https://static.wixstatic.com/media/ce4aaa_ae8902ada42c43868685916092fa1a0a~mv2.jpg"
                }
                alt="Dental operatory"
                fill
                className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                unoptimized
              />
            </div>
          </div>

          <div className="relative -mt-12 sm:-mt-16 ml-6 sm:ml-16 w-[90%] sm:w-[88%] rounded-[26px] p-[2px] bg-gradient-to-tr from-[#FFF9EE] via-[#FFF1D6] to-[#FFE29E] shadow-[0_12px_35px_rgba(255,209,102,0.35)]">
            <div className="rounded-[24px] overflow-hidden relative h-[240px] sm:h-[320px]">
              <Image
                src={
                  data.image2 ||
                  "https://static.wixstatic.com/media/ce4aaa_c98e5b66358e412fb915c419bab832bf~mv2.jpg"
                }
                alt="Clinic auditorium"
                fill
                className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                unoptimized
              />
            </div>
          </div>
        </div>

        {/* Right: Text + Tags */}
        <div className="flex flex-col h-full justify-start">
          <div className="border-b border-slate-200 pb-8">
            <span className="inline-flex items-center text-xs font-semibold uppercase tracking-wide text-[#0EA5E9] bg-[#E6F8FF] px-3 py-1 rounded-full">
              {badge}
            </span>
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0EA5E9] via-[#11CAB7] to-[#065F46]">
                {title}
              </span>
            </h1>

            <p className="mt-5 text-slate-700 text-base sm:text-lg leading-relaxed">
              {description}
            </p>
          </div>

          <div className="mt-8 lg:mt-10 flex flex-col w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {points.map((p, i) => (
                <div
                  key={i}
                  className="group flex items-center gap-3 rounded-[999px] border border-slate-200/70 bg-white/70 backdrop-blur-md px-5 py-3 shadow-[0_0px_12px_rgba(255,209,102,0.2)] hover:shadow-md transition-all"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="shrink-0"
                  >
                    <circle cx="12" cy="12" r="12" className="fill-[#E6F8FF]" />
                    <path
                      d="M7 12.5l3.2 3.2L17 8.9"
                      stroke="#10B981"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="font-semibold text-slate-800 text-sm sm:text-base">
                    {p}
                  </span>
                  <span className="ml-auto h-[8px] w-[8px] rounded-full bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4 pt-6 border-t border-slate-200 w-full justify-center lg:justify-start">
              <Link
                href="/about-us"
                className="inline-flex items-center justify-center h-[50px] px-7 rounded-[28px] font-semibold text-sm text-white bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] transition-transform hover:-translate-y-0.5"
              >
                About Us
              </Link>
              <Link
                href="https://wa.me/8999730030"
                className="inline-flex items-center justify-center h-[50px] px-7 rounded-[28px] font-semibold text-slate-900 bg-white border border-[#00B7FF] shadow-[0_0px_24px_rgba(17,202,183,0.30)] transition-all hover:bg-slate-50 active:scale-98"
              >
                Book an Appointment
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
