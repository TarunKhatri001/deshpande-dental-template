"use client";
import React, { useState } from "react";
import { ChevronDown, MailOpen } from "lucide-react";

const FAQ = ({ items = [], whatsappHref = "#" }) => {
  const [openIndex, setOpenIndex] = useState(null);

  // Toggle Logic
  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // If no data is passed, return null or a placeholder
  if (!items || items.length === 0) return null;

  return (
    <section className="w-full mx-auto px-4 md:px-6 py-12 md:py-20 font-sans bg-white">
      {/* --- HEADER --- */}
      <div className="flex justify-center mb-12 md:mb-16">
        <div className="relative z-10">
          <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400/30 via-white/10 to-yellow-400/30 rounded-full blur-2xl opacity-100"></div>
          <div className="relative bg-white rounded-full px-8 md:px-12 py-3 md:py-4 shadow-sm text-center">
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight">
              Frequently Asked{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                Questions
              </span>
            </h2>
          </div>
        </div>
      </div>

      {/* --- MAIN LIST --- */}
      <div className="max-w-4xl mx-auto pb-12 relative z-[2]">
        <div className="flex flex-col gap-4 md:gap-5">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`
                  bg-white rounded-2xl overflow-hidden transition-all duration-300 border
                  ${
                    isOpen
                      ? "border-[#00B7FF] shadow-[0_10px_40px_-10px_rgba(0,183,255,0.15)]"
                      : "border-slate-100 shadow-[0_4px_20px_-5px_rgba(0,0,0,0.05)] hover:border-[#00B7FF]/50 hover:-translate-y-0.5"
                  }
                `}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full text-left px-6 py-5 flex justify-between items-center cursor-pointer outline-none group"
                >
                  <span
                    className={`
                      text-lg font-bold transition-colors duration-300 mr-4
                      ${
                        isOpen
                          ? "text-[#00B7FF]"
                          : "text-[#082F3E] group-hover:text-[#00B7FF]"
                      }
                    `}
                  >
                    {item.question}
                  </span>

                  {/* Icon Circle */}
                  <div
                    className={`
                      flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300
                      ${
                        isOpen
                          ? "bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] text-white rotate-180"
                          : "bg-slate-100 text-slate-500 group-hover:bg-[#e0f7fa] group-hover:text-[#00B7FF]"
                      }
                    `}
                  >
                    <ChevronDown size={18} />
                  </div>
                </button>

                {/* Content Area */}
                <div
                  className={`
                    transition-[max-height,opacity] duration-300 ease-in-out overflow-hidden
                    ${
                      isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                    }
                  `}
                >
                  <div className="px-6 pb-6 pt-0 text-slate-600 leading-relaxed border-t border-dashed border-slate-100 mt-2">
                    <br />
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* --- FOOTER CARD --- */}
        <div className="mt-16 md:mt-20 -mb-14 text-center flex flex-col items-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] text-white rounded-full flex items-center justify-center text-2xl mb-6 shadow-lg shadow-cyan-500/30">
            <MailOpen size={28} />
          </div>
          <h3 className="m-0 mb-3 text-[#082F3E] text-2xl font-bold">
            Still have questions?
          </h3>
          <p className="text-slate-500 max-w-[500px] mb-8">
            Can't find the answer you're looking for? Please chat with our
            friendly team.
          </p>
          <a
            href={whatsappHref}
            className="
              inline-flex items-center gap-2 px-8 py-3 rounded-full 
              bg-white border border-[#00B7FF] text-[#00B7FF] font-semibold
              shadow-[0_4px_14px_0_rgba(0,183,255,0.2)]
              transition-all duration-300 
              hover:bg-gradient-to-r hover:from-[#00B7FF] hover:to-[#11CAB7] hover:text-white hover:border-transparent hover:-translate-y-1
            "
          >
            Contact Us Today
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;