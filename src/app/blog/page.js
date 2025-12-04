import { Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import websiteData from "../../data/websiteData.json";

export default function Blogs({ openedBlog }) {
  const blogPosts = websiteData.blogs;
  return (
    <section className="w-full mx-auto px-6 py-12 font-sans bg-white">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold text-[#082F3E]">All Blogs</h2>
      </div>
      <div className="flex flex-wrap justify-center gap-8">
        {blogPosts.map((post) => {
          if (openedBlog && post.slug === openedBlog) return null;
          return (
            <article
              key={post.slug}
              className="group flex flex-col w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] rounded-[2rem] border border-slate-100 shadow-lg overflow-hidden"
            >
              <div className="h-56 w-full overflow-hidden relative bg-slate-100">
                <Image
                  src={post.image}
                  alt={post.imageAlt || post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  unoptimized
                />
              </div>
              <div className="p-8 text-center">
                <div className="text-xs text-slate-400 mb-4 flex items-center justify-center gap-1.5">
                  <Calendar className="w-3 h-3" /> {post.date}
                </div>
                <h3 className="text-xl font-bold text-[#082F3E] mb-3">
                  {post.title}
                </h3>
                <p className="text-slate-600 text-sm mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blogs/${post.slug}`}
                  className="inline-flex items-center justify-center h-10 px-6 rounded-full bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] text-white font-bold text-sm"
                >
                  Read Article
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
