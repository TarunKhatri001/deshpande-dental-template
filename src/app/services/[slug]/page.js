import Image from "next/image";
import ReactMarkdown from "react-markdown";
import Services from "../page";
import websiteData from "../../../data/websiteData.json";

export async function generateStaticParams() {
  if (!websiteData.services) return [];
  return websiteData.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = websiteData.services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.seo?.title || service.title,
    description: service.seo?.description || service.excerpt,
    openGraph: {
      title: service.seo?.title || service.title,
      description: service.seo?.description || service.excerpt,
      images: [{ url: service.image, alt: service.imageAlt || service.title }],
    },
  };
}

export default async function ServiceDetails({ params }) {
  const { slug } = await params;
  const service = websiteData.services.find((s) => s.slug === slug);

  if (!service)
    return <div className="p-20 text-center">Service Not Found</div>;

  return (
    <>
      <article className="max-w-5xl mx-auto pt-12 pb-20 px-6">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-center text-[#082F3E] mb-10">
          {service.title}
        </h1>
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
        <div className="prose prose-lg max-w-none prose-slate mx-auto">
          <ReactMarkdown>{service.content}</ReactMarkdown>
        </div>
      </article>
      <Services openedService={slug} />
    </>
  );
}
