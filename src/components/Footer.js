"use client";
import React from "react";
import Link from "next/link";
import {
  Phone,
  MapPin,
  Facebook,
  Instagram,
  MessageCircleMore as Chat,
  ArrowRight,
  Star,
  Clock,
} from "lucide-react";

const SOCIAL_ICONS = {
  instagram: Instagram,
  facebook: Facebook,
  whatsapp: Chat,
};

const Footer = ({ business, whatsappHref, telHref }) => {
  const links = business.navigation.footer;

  const services = [
    { name: "Dental Implants", href: "/services/dental-implants-solapur" },
    {
      name: "Full Mouth Rehabilitation",
      href: "/services/full-mouth-rehabilitation-solapur",
    },
    {
      name: "Complete and Partial Dentures",
      href: "/services/dentures-solapur",
    },
    { name: "Veneers", href: "/serices/dental-veneers-solapur" },
    {
      name: "Smile Designing",
      href: "/services/smile-design-aesthetic-restoration-solapur",
    },
    {
      name: "Crowns & Bridges",
      href: "/services/dental-crowns-bridges-solapur",
    },
    {
      name: "Teeth Whitening",
      href: "/services/teeth-whitening-solapur",
    },
    {
      name: "Root Canal Treatment",
      href: "/services/root-canal-treatment-solapur",
    },
    {
      name: "Tooth Preservation (Dental Fillings)",
      href: "/services/tooth-preservation-fillings-solapur",
    },
    {
      name: "TMJ Disorder Management",
      href: "/services/tmj-disorders-management-solapur",
    },
  ];

  // Original footer design: when the name suffix starts with "&", the
  // ampersand stays at the end of the first name line
  // (e.g. "Deshpande Dental Care &" / "Implant Centre").
  const suffix = (business.identity.nameSuffix || "").trimStart();
  const suffixStartsWithAmpersand = suffix.startsWith("&");
  const nameFirstLine = suffixStartsWithAmpersand
    ? `${business.identity.name} &`
    : business.identity.name;
  const nameSecondLine = suffixStartsWithAmpersand
    ? suffix.slice(1).trimStart()
    : suffix;

  const showCredits = Boolean(
    business.credits && business.credits.label && business.credits.url
  );

  const socialMedia = (business.social ?? [])
    .map((item) => ({
      Icon: SOCIAL_ICONS[item.platform],
      link: item.platform === "whatsapp" ? whatsappHref : item.url,
    }))
    .filter((item) => Boolean(item.Icon && item.link));

  return (
    <footer className="relative w-full font-sans">
      {/* Top CTA Section */}
      <div className="relative z-20 w-full px-4 md:px-0 -mb-20 md:-mb-24 pointer-events-none">
        <div className="max-w-5xl mx-auto pointer-events-auto bg-gradient-to-r from-[#082F3E] to-[#02161e] rounded-[2.5rem] p-6 md:p-12 shadow-[0_20px_60px_rgba(0,183,255,0.2)] border border-white/10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#00B7FF] opacity-20 blur-[80px] rounded-full pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#11CAB7] opacity-10 blur-[80px] rounded-full pointer-events-none"></div>

          <div className="relative z-10 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#11CAB7] text-xs font-semibold tracking-wide mb-3 uppercase">
              <Star size={12} fill="currentColor" />
              New Patients Welcome
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Ready for your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                Dream Smile?
              </span>
            </h2>
            <p className="text-slate-300 text-sm md:text-base max-w-md">
              Book your consultation today at Solapur's most advanced dental
              centre.
            </p>
          </div>

          <Link
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] text-white font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-[0_0_30px_rgba(0,183,255,0.4)] transition-all duration-300 flex items-center gap-2 group transform hover:-translate-y-1 active:scale-95"
          >
            Book an Appointment
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="bg-[#02161e] pt-32 md:pt-40 pb-10 rounded-t-[3rem] relative overflow-hidden mt-[-20px]">
        <div className="absolute top-40 left-[-100px] w-[400px] h-[400px] bg-[#00B7FF] opacity-5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#ffd166] opacity-5 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-y-10 gap-x-4 md:gap-8 mb-16 border-b border-white/5 pb-12">
            {/* Logo & Socials */}
            <div className="col-span-2 md:col-span-4 space-y-6">
              <div className="flex items-center gap-5">
                <img
                  src={business.branding.logoMonochrome.src}
                  alt={business.branding.logoMonochrome.alt}
                  className="w-16 h-16 md:w-18 md:h-18 object-contain"
                  onError={(e) => {
                    e.target.style.display = "none"; // Hide if missing
                  }}
                />
                <div>
                  <span className="text-xl md:text-2xl font-bold text-white block leading-tight">
                    {nameFirstLine}
                    {nameSecondLine && (
                      <span className="text-[#11CAB7] block">
                        {nameSecondLine}
                      </span>
                    )}
                  </span>
                  <span className="text-[10px] tracking-widest text-slate-400 uppercase">
                    {business.identity.locationLabel}
                  </span>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed pr-4">
                {business.identity.footerTagline}
              </p>
              <div className="flex gap-3 pt-2">
                {socialMedia.map(({ Icon, link }, i) => (
                  <a
                    key={i}
                    href={link}
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:bg-[#00B7FF] hover:text-[#02161e] hover:border-transparent transition-all duration-300 group"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Links Column */}
            <div className="col-span-1 md:col-span-2 md:col-start-6 space-y-6">
              <h3 className="text-white font-bold text-lg">Links</h3>
              <ul className="space-y-3">
                {links.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-[#00B7FF] hover:pl-2 transition-all duration-300 text-sm block"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Column */}
            <div className="col-span-1 md:col-span-2 space-y-6">
              <h3 className="text-white font-bold text-lg">Services</h3>
              <ul className="space-y-3">
                {services.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-[#11CAB7] hover:pl-2 transition-all duration-300 text-sm block"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="col-span-2 md:col-span-3 space-y-4">
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 relative group hover:border-[#00B7FF]/30 transition-colors">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#00B7FF]/10 to-transparent rounded-bl-3xl rounded-tr-3xl pointer-events-none"></div>

                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                  <MapPin size={18} className="text-[#00B7FF]" /> Visit Us
                </h3>

                <div className="space-y-4">
                  <p className="text-slate-300 text-sm leading-relaxed pl-3 border-l-2 border-[#11CAB7]/30 hover:underline">
                    <a href="https://www.google.com/maps/dir//Besides+District+Court,+131,+Civil+Chowk,+opp.+New+Building+of+Civil+Hospital,+Sidheshwar+Peth,+Solapur,+Maharashtra+413003/@26.8173623,75.8185309,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bc5da6dbe3f469d:0x8b865f296b26a113!2m2!1d75.9107993!2d17.6661852?entry=ttu&g_ep=EgoyMDI1MTIwMS4wIKXMDSoASAFQAw%3D%3D">
                      131, Siddheshwar Peth, Civil Chowk, Opposite Civil
                      Hospital, Besides District Court, Solapur 413003
                    </a>
                  </p>
                  <br />
                  <p className="text-slate-300 text-sm leading-relaxed pl-3 border-l-2 border-[#11CAB7]/30 hover:underline">
                    <a href="https://www.google.com/maps/dir//Shop+No.+4,+Kalyani+Majestic,+Plot+No.+18,+2,+Hotgi+Rd,+near+H.P.+Gas+Godown,+Antrolikar+Nagar,+Solapur,+Maharashtra+413003/@26.8173623,75.8185309,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bc5db7391905e4b:0x43e61c3f051e3c92!2m2!1d75.9195395!2d17.6477744?entry=ttu&g_ep=EgoyMDI1MTIwMS4wIKXMDSoASAFQAw%3D%3D">
                      Plot No. 18, Shop No. 4, Kalyani Majestic, Near H.P, Gas
                      Godown, Antrolikar Nagar -2, Hotgi Road, Solapur 413003
                    </a>
                  </p>
                  <br />
                  <p className="text-slate-300 text-sm leading-relaxed pl-3 border-l-2 border-[#11CAB7]/30 hover:underline">
                    <a href="https://www.google.com/maps/dir//Plot+No.34,+Block+No.+13+%26+14,+Besides+Mehta+School,+Vishal+Nagar,+Jule,+Solapur,+Maharashtra+413004/@26.8173623,75.8185309,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bc5db71c582d439:0x28a822309b6f62a6!2m2!1d75.9032454!2d17.6355457?entry=ttu&g_ep=EgoyMDI1MTIwMS4wIKXMDSoASAFQAw%3D%3D">
                      Plot No. 34, Block No. 13 & 14, Besides Mehta School,
                      Vishal Nagar, Jule Solapur, Solapur 403004
                    </a>
                  </p>

                  <div className="flex items-center gap-3 pt-2">
                    <div className="w-9 h-9 rounded-full bg-[#00B7FF]/10 flex items-center justify-center text-[#00B7FF] shrink-0">
                      <Phone size={16} />
                    </div>
                    <div>
                      <a
                        href={telHref}
                        className="text-white font-bold text-sm hover:underline"
                      >
                        {business.contact.phone?.display}
                      </a>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Clock size={10} />
                        {business.hours?.display ? ` ${business.hours.display}` : ""}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white font-medium text-center md:text-left">
            <p>
              <span className="block md:inline">
                {`© ${business.identity.copyright.year} ${business.identity.copyright.holder}.`}
              </span>
              <span className="hidden md:inline"> </span>
              <span className="block md:inline">All rights reserved.</span>
            </p>
            {showCredits && (
              <p>
                Designed and Managed by{" "}
                <a
                  href={business.credits.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-200 underline hover:text-yellow-300 transition-colors"
                >
                  {business.credits.label}
                </a>
              </p>
            )}
            <div className="flex gap-6">
              <Link
                href="/privacy-policy"
                className="hover:text-[#11CAB7] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="hover:text-[#11CAB7] transition-colors"
              >
                Terms and Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;