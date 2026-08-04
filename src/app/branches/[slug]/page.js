import Image from "next/image";
import ReactMarkdown from "react-markdown";
import MediaGallery from "../../../components/MediaGallery";
import websiteData from "../../../data/websiteData.json";

export async function generateStaticParams() {
  if (!websiteData.branches) return [];
  return websiteData.branches
    .filter((b) => b.slug)
    .map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const branch = websiteData.branches.find((b) => b.slug === slug);

  if (!branch) {
    return { title: "Branch Not Found" };
  }

  return {
    title: branch.seo?.title || branch.title,
    description: branch.seo?.description || branch.excerpt,
    openGraph: {
      title: branch.seo?.title || branch.title,
      description: branch.seo?.description || branch.excerpt,
      images: [
        {
          url: branch.image,
          alt: branch.imageAlt || branch.title,
        },
      ],
    },
  };
}

export default async function BranchDetails({ params }) {
  const { slug } = await params;
  const branch = websiteData.branches.find((b) => b.slug === slug);

  if (!branch) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold text-slate-800">Branch Not Found</h1>
      </div>
    );
  }

  return (
    <article>
      <div className="max-w-5xl mx-auto py-12 px-6">
        {/* 1. TITLE Section */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl text-center font-extrabold leading-tight tracking-tight text-slate-900 mb-10 max-w-4xl mx-auto">
          {branch.title}
        </h1>

        {/* 2. IMAGE Section */}
        <div className="mb-16 relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg">
          <Image
            src={branch.image}
            alt={branch.imageAlt || branch.title}
            fill
            className="object-cover"
            priority
            unoptimized
          />
        </div>

        {/* 3. MARKDOWN Section */}
        <div className="prose prose-lg max-w-none prose-slate prose-headings:font-bold prose-headings:text-slate-900 prose-a:text-[#009EDB] mx-auto pb-14">
          <ReactMarkdown>{branch.content}</ReactMarkdown>
        </div>
      </div>

      {/* 4. MEDIA GALLERY Section */}
      {branch.gallery && branch.gallery.length > 0 && (
        <MediaGallery items={branch.gallery} asSlider={false} />
      )}
    </article>
  );
}
