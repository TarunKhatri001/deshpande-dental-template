import Image from "next/image";
import ReactMarkdown from "react-markdown";
import websiteData from "../../../data/websiteData.json";
import Cases from "@/components/home/Cases";
import MediaGallery from "@/components/MediaGallery";

export async function generateStaticParams() {
  if (!websiteData.cases) return [];
  return websiteData.cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = websiteData.cases.find((p) => p.slug === slug);

  if (!post) return { title: "Post Not Found" };

  return {
    // Priority: Custom SEO Title -> Default Blog Title
    title: post.seo?.metaTitle || post.title,

    // Priority: Custom SEO Desc -> Default Excerpt
    description: post.seo?.metaDescription || post.text,

    // Open Graph for Social Sharing
    openGraph: {
      title: post.seo?.metaTitle || post.title,
      description: post.seo?.metaDescription || post.text,
      images: [{ url: post.image, alt: post.imageAlt || post.title }],
      type: "article",
    },
  };
}

export default async function CaseDetails({ params }) {
  const { slug } = await params;
  const post = websiteData.cases.find((p) => p.slug === slug);

  if (!post) return <div className="p-20 text-center">Case Not Found</div>;

  return (
    <>
      <article className="max-w-5xl mx-auto py-12 px-6">
        <div className="prose prose-lg max-w-none prose-slate mx-auto">
          <h1>{post.title}</h1>
        </div>
      </article>
      <MediaGallery items={post.gallery} asSlider={false} />
      <Cases openCase={slug} cases={websiteData.cases} />
    </>
  );
}
