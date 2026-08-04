import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import websiteData from "@/data/websiteData.json";

export default function Services({ openedService }) {
  const items = websiteData.services;

  return (
    <>
      {!openedService && (
        <Head>
          <title>Our Dental Services | Deshpande Dental Care Solapur</title>
          <meta
            name="description"
            content="Comprehensive dental treatments in Solapur: Dental Implants, Root Canal Treatment, Smile Design, and Maxillofacial Prosthetics by Dr. Varun & Dr. Rucha Deshpande."
          />
          <meta
            name="keywords"
            content="Dental Services Solapur, Root Canal Cost Solapur, Dental Implants, Teeth Whitening, Crown and Bridge, Dentures, Kids Dentistry, Gum Surgery"
          />
        </Head>
      )}

      <section className="w-full mx-auto px-6 py-12 pb-20 font-sans bg-white">
        <div className="flex justify-center mb-8 md:mb-12">
          <div className="relative z-10">
            <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400/30 via-white/10 to-yellow-400/30 rounded-full blur-2xl opacity-100"></div>
            <div className="relative bg-white rounded-full px-8 md:px-12 py-3 md:py-4 shadow-sm text-center">
              {openedService ? (
                <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight">
                  Other{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                    Treatments
                  </span>
                </h2>
              ) : (
                <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight">
                  All{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                    Services
                  </span>
                </h2>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {items.map((service) => {
            // Hide the currently open service if this is used as a "Related" section
            if (openedService && service.slug === openedService) return null;

            return (
              <article
                key={service.slug}
                className="group flex flex-col w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] rounded-[2rem] border border-slate-100 shadow-lg overflow-hidden"
              >
                <div className="h-72 w-full overflow-hidden relative">
                  <Image
                    src={service.image}
                    alt={service.imageAlt || service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    unoptimized
                  />
                </div>
                <div className="p-8 text-center">
                  <h3 className="text-xl font-bold text-[#082F3E] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm mb-6 line-clamp-3">
                    {service.excerpt}
                  </p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center justify-center h-10 px-6 rounded-full bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] text-white font-bold text-sm"
                  >
                    Learn More
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
