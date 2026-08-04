import Image from "next/image";
import ReactMarkdown from "react-markdown";
import Services from "../page";
import websiteData from "../../../data/websiteData.json";
import FAQ from "@/components/FAQ";

// 1. Pre-generate routes for all services at build time
export async function generateStaticParams() {
  if (!websiteData.services) return [];
  return websiteData.services.map((s) => ({ slug: s.slug }));
}

// 2. Fetch SEO Metadata (Updated to match 'metaTitle' structure)
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = websiteData.services.find((s) => s.slug === slug);

  if (!service) return { title: "Service Not Found" };

  return {
    // Priority: Custom SEO Title -> Default Service Title
    title: service.seo?.metaTitle || service.title,

    // Priority: Custom SEO Desc -> Default Excerpt
    description: service.seo?.metaDescription || service.excerpt,

    // Open Graph for sharing on WhatsApp/FB
    openGraph: {
      title: service.seo?.metaTitle || service.title,
      description: service.seo?.metaDescription || service.excerpt,
      images: [{ url: service.image, alt: service.imageAlt || service.title }],
      type: "website",
    },
  };
}

// 3. Main Service Page Component
export default async function ServiceDetails({ params }) {
  const { slug } = await params;
  const service = websiteData.services.find((s) => s.slug === slug);

  if (!service)
    return <div className="p-20 text-center">Service Not Found</div>;

  return (
    <>
      <article className="max-w-5xl mx-auto pt-12 pb-20 px-6">
        {/* Main H1 Title */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-center text-[#082F3E] mb-10">
          {service.title}
        </h1>

        {/* Hero Image */}
        <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-xl mb-10 bg-slate-100">
          <Image
            src={service.image}
            alt={service.imageAlt || service.title}
            fill
            className="object-cover"
            priority
            unoptimized
          />
        </div>

        {/* Markdown Content */}
        <div className="prose prose-lg max-w-none prose-slate mx-auto">
          <ReactMarkdown>{service.content}</ReactMarkdown>
        </div>
      </article>
      <FAQ items={service.faq} />

      {/* Related Services Section (passing 'slug' to hide the current one) */}
      <Services openedService={slug} />
    </>
  );
}
