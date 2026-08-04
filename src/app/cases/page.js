import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import websiteData from "@/data/websiteData.json";

export default function Cases({ openCase }) {
  const items = websiteData.cases;

  // Filter items first to avoid rendering "undefined" or empty holes in the grid
  const displayedItems = openCase
    ? items.filter((it) => it.slug !== openCase)
    : items;

  return (
    <>
      {!openCase && (
        <Head>
          <title>
            Our Dental Treatment Cases | Deshpande Dental Care Solapur
          </title>
          <meta
            name="description"
            content="Comprehensive dental treatments cases in Solapur: Dental Implants, Root Canal Treatment, Smile Design, and Maxillofacial Prosthetics by Dr. Varun & Dr. Rucha Deshpande."
          />
          <meta
            name="keywords"
            content="Dental Services Solapur, Root Canal Cost Solapur, Dental Implants, Teeth Whitening, Crown and Bridge, Dentures, Kids Dentistry, Gum Surgery"
          />
        </Head>
      )}

      <section className="w-full mx-auto px-4 md:px-6 py-12 pb-20 font-sans bg-white">
        {/* Header */}
        <div className="flex justify-center mb-12 md:mb-16">
          <div className="relative z-10">
            <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400/30 via-white/10 to-yellow-400/30 rounded-full blur-2xl opacity-100"></div>
            <div className="relative bg-white rounded-full px-8 md:px-12 py-3 md:py-4 shadow-sm text-center">
              {openCase ? (
                <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight">
                  Other{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                    Cases
                  </span>
                </h2>
              ) : (
                <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight">
                  All{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                    Cases
                  </span>
                </h2>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mx-auto">
          {displayedItems.map((it, i) => (
            <div key={i} className="flex flex-col h-full">
              <div
                className="rounded-3xl h-full transition-all duration-500 overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-1"
                style={{
                  background:
                    "linear-gradient(180deg,#ffffff 0%,#fefcf8 100%), radial-gradient(260px 160px at 12% 8%, rgba(0,183,255,0.18), transparent 45%), radial-gradient(260px 160px at 88% 92%, rgba(255,209,102,0.55), transparent 40%)",
                  boxShadow:
                    "0 10px 28px rgba(0,183,255,0.12), 0 6px 18px rgba(255,209,102,0.20)",
                  border: "1px solid rgba(255,255,255,0.6)",
                }}
              >
                {/* Image Container */}
                <div className="w-full h-56 md:h-80 relative bg-slate-100 flex-shrink-0">
                  <Image
                    src={it.image}
                    alt={it.title}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    unoptimized
                  />
                </div>

                {/* Content Container */}
                <div className="flex flex-col items-center text-center p-6 md:p-8 flex-grow">
                  <h3 className="text-xl font-bold text-[#082F3E] mb-3 line-clamp-1">
                    {it.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 mb-6 flex-grow line-clamp-3">
                    {it.text}
                  </p>

                  <Link
                    href={`/cases/${it.slug}`}
                    className="mt-auto inline-flex items-center justify-center h-10 px-8 rounded-full bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] text-white font-semibold text-sm shadow-md transition-all hover:shadow-lg hover:scale-[1.02] active:scale-95"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
