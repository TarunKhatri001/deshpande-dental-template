import Link from "next/link";
import Image from "next/image";
import websiteData from "@/data/websiteData.json";

export default function Services({ openedService }) {
  const items = websiteData.services;
  return (
    <section className="w-full mx-auto px-6 py-12 font-sans bg-white">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold text-[#082F3E]">All Services</h2>
      </div>
      <div className="flex flex-wrap justify-center gap-8">
        {items.map((service) => {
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
  );
}
