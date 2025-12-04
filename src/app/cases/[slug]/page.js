import Image from "next/image";
import ReactMarkdown from "react-markdown";
import websiteData from "../../../data/websiteData.json";
import Cases from "@/components/home/Cases";

export async function generateStaticParams() {
  if (!websiteData.cases) return [];
  return websiteData.cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = websiteData.cases.find((p) => p.slug === slug);
  if (!post) return { title: "Case Not Found" };
  return { title: post.title, description: post.text };
}

export default async function CaseDetails({ params }) {
  const { slug } = await params;
  const post = websiteData.cases.find((p) => p.slug === slug);

  if (!post) return <div className="p-20 text-center">Case Not Found</div>;

  return (
    <>
      <article className="max-w-5xl mx-auto py-12 px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-[#082F3E] mb-10">
          {post.title}
        </h1>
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
      <Cases openCase={slug} cases={websiteData.cases} />
    </>
  );
}
