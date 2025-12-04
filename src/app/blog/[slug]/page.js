import Image from "next/image";
import ReactMarkdown from "react-markdown";
import { Calendar } from "lucide-react";
import Blogs from "../page";
import websiteData from "../../../data/websiteData.json";

export async function generateStaticParams() {
  if (!websiteData.blogs) return [];
  return websiteData.blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = websiteData.blogs.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.seo?.title || post.title,
    description: post.seo?.description || post.excerpt,
    openGraph: {
      images: [{ url: post.image, alt: post.imageAlt || post.title }],
    },
  };
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = websiteData.blogs.find((p) => p.slug === slug);

  if (!post) return <div className="p-20 text-center">Post Not Found</div>;

  return (
    <>
      <article className="max-w-5xl mx-auto pt-12 pb-20 px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-[#082F3E] mb-6">
          {post.title}
        </h1>
        <div className="flex items-center justify-center gap-4 text-sm text-slate-500 mb-10">
          <span className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#009EDB]" /> {post.date}
          </span>
          <span className="px-3 py-1 rounded-full bg-cyan-50 text-xs font-bold text-[#009EDB] border border-cyan-100 uppercase">
            {post.category}
          </span>
        </div>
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
        <div className="prose prose-lg max-w-none prose-slate mx-auto">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>
      </article>
      <Blogs openedBlog={slug} />
    </>
  );
}
