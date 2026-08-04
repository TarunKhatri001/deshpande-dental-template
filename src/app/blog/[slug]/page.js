import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Calendar } from "lucide-react";
import Blogs from "../page";
import websiteData from "../../../data/websiteData.json";
import FAQ from "@/components/FAQ";

// 1. Pre-generate routes for all blog posts at build time
export async function generateStaticParams() {
  if (!websiteData.blogs) return [];
  return websiteData.blogs.map((b) => ({ slug: b.slug }));
}

// 2. Fetch SEO Metadata (Updated to match your JSON structure)
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = websiteData.blogs.find((p) => p.slug === slug);

  if (!post) return { title: "Post Not Found" };

  return {
    // Priority: Custom SEO Title -> Default Blog Title
    title: post.seo?.metaTitle || post.title,

    // Priority: Custom SEO Desc -> Default Excerpt
    description: post.seo?.metaDescription || post.excerpt,

    // Open Graph for Social Sharing
    openGraph: {
      title: post.seo?.metaTitle || post.title,
      description: post.seo?.metaDescription || post.excerpt,
      images: [{ url: post.image, alt: post.imageAlt || post.title }],
      type: "article",
    },
  };
}

// 3. The Main Blog Post Component
export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = websiteData.blogs.find((p) => p.slug === slug);

  if (!post) return <div className="p-20 text-center">Post Not Found</div>;

  const processedContent = post.content
    .replace(/\\n/g, "\n")
    .replace(/\\\\/g, "")
    .replace(/\\/g, "");

  return (
    <>
      <article className="max-w-5xl mx-auto pt-12 pb-20 px-6">
        {/* Main H1 - Crucial for SEO */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-[#082F3E] mb-6">
          {post.title}
        </h1>

        {/* Metadata Row */}
        <div className="flex items-center justify-center gap-4 text-sm text-slate-500 mb-10">
          <span className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#009EDB]" /> {post.date}
          </span>
          <span className="px-3 py-1 rounded-full bg-cyan-50 text-xs font-bold text-[#009EDB] border border-cyan-100 uppercase">
            {post.category}
          </span>
        </div>

        {/* Hero Image */}
        <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-xl mb-10 bg-slate-100">
          <Image
            src={post.image}
            alt={post.imageAlt || post.title}
            fill
            className="object-cover"
            priority
            unoptimized
          />
        </div>

        {/* Markdown Content */}
        <div className="prose prose-lg max-w-none prose-slate mx-auto">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {processedContent}
          </ReactMarkdown>
        </div>
      </article>
      <FAQ items={post.faq} />

      {/* Related Blogs Section (passing 'slug' to hide the current post) */}
      <Blogs openedBlog={slug} />
    </>
  );
}
