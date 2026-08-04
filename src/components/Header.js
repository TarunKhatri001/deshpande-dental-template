"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [headerHeight, setHeaderHeight] = useState(0); // State for dynamic height

  const menuRef = useRef(null);
  const headerRef = useRef(null); // Ref for the main header
  const lastScrollY = useRef(0);

  const navLinks = [
    { name: "About Us", href: "/about-us" },
    { name: "Services", href: "/services" },
    { name: "Cases", href: "/cases" },
    { name: "Gallery", href: "/gallery" },
    { name: "Journals", href: "/journals" },
    { name: "Blog", href: "/blog" },
  ];

  // 1. Measure Header Height to prevent overlap
  useEffect(() => {
    const updateHeight = () => {
      if (headerRef.current) {
        setHeaderHeight(headerRef.current.offsetHeight);
      }
    };

    // Initial measure
    updateHeight();

    // Update on resize (in case user rotates phone or resizes window)
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  // 2. Handle Scroll Direction (Hide/Show)
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // If we are very close to top, always show header (prevents flickering)
      if (currentScrollY < 10) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      // Hide if scrolling down, Show if scrolling up
      if (currentScrollY > lastScrollY.current) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 3. Close menu on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* SPACER DIV: 
         This pushes the site content down by the exact height of the header 
         so the "About Us" or Hero section isn't hidden.
      */}
      <div style={{ height: `${headerHeight}px` }} className="w-full" />

      <header
        ref={headerRef} // Attach ref here to measure height
        className={`fixed top-0 left-0 right-0 w-full z-50 flex justify-center items-center pt-4 pb-6 md:py-8 bg-white transition-transform duration-300 ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div
          className="w-[95%] md:w-[92%] max-w-[1200px] relative"
          ref={menuRef}
        >
          <div className="relative rounded-[28px] p-[1.5px] bg-gradient-to-r from-[#A5EFFF] via-[#9EEDE8] to-[#B2F3FF] shadow-[0_12px_40px_rgba(0,183,255,0.12)] z-20">
            <div className="flex items-center justify-between rounded-[26px] bg-[linear-gradient(to_bottom,_#DDF7FF_0%,_#FFFFFF_50%,_#DDF7FF_100%)] backdrop-blur-xl px-5 sm:px-6 lg:px-10 py-4">
              <Link href="/" className="flex items-center gap-2 sm:gap-4">
                <img
                  src="/assets/uploads/logo.webp"
                  alt="Deshpande Dental Care Logo"
                  className="w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] lg:w-[60px] lg:h-[60px] shrink-0"
                />
                <h1 className="text-[#08303E] text-[0.85rem] sm:text-[1.1rem] lg:text-[1.35rem] font-extrabold leading-tight">
                  Deshpande Dental Care
                  <br className="block" />
                  <span className="font-semibold text-[#1D7A8C]">
                    & Implant Centre
                  </span>
                </h1>
              </Link>

              <nav className="hidden xl:flex gap-5 2xl:gap-7">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="relative text-[#08303E] font-medium group text-sm 2xl:text-base"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded bg-gradient-to-r from-[#59D6FF] to-[#7EE7E0] transition-all duration-300 group-hover:w-full" />
                  </Link>
                ))}
              </nav>

              <Link
                href="https://wa.me/918999730030"
                className="hidden xl:inline-flex items-center justify-center h-[45px] lg:h-[50px] px-6 lg:px-7 rounded-[28px] font-bold text-white bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] transition-transform hover:-translate-y-0.5 relative overflow-hidden text-sm lg:text-base"
              >
                Contact Us
                <span className="absolute -inset-px rounded-[26px] ring-1 ring-white/20 pointer-events-none" />
              </Link>

              <button
                className="xl:hidden text-[#08303E] focus:outline-none shrink-0"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-7 h-7 sm:w-8 sm:h-8"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-7 h-7 sm:w-8 sm:h-8"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 p-[1.5px] rounded-[20px] bg-gradient-to-r from-[#A5EFFF] to-[#B2F3FF] shadow-lg z-30 xl:hidden origin-top animate-[fadeIn_0.3s_ease-out]">
              <div className="bg-white/95 backdrop-blur-xl rounded-[18px] p-6 flex flex-col gap-4 text-center">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-[#08303E] font-semibold text-lg hover:text-[#00B7FF] transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                <hr className="border-gray-100" />
                <Link
                  href="https://wa.me/918999730030"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full h-[50px] flex items-center justify-center rounded-[28px] font-bold text-white bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}