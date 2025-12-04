import { Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function BlogSection({ blogs = [] }) {
  return (
    <section className="w-full pb-12 pt-16 px-6 bg-white font-sans">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold text-[#082F3E] text-center mb-16">
          Latest Dental News
        </h2>
        <div className="flex flex-wrap justify-center gap-8 mb-16">
          {blogs.slice(0, 5).map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] rounded-[2rem] border border-slate-100 overflow-hidden shadow-lg hover:-translate-y-2 transition-all"
            >
              <div className="h-56 w-full overflow-hidden relative bg-slate-100">
                <Image
                  src={post.image}
                  alt={post.imageAlt || post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  unoptimized
                />
                <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-white/95 text-[11px] font-bold text-[#009EDB]">
                  {post.category}
                </span>
              </div>
              <div className="p-8 flex flex-col flex-grow items-center text-center">
                <div className="text-xs text-slate-400 mb-4 font-medium">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> {post.date}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#082F3E] mb-3">
                  {post.title}
                </h3>
                <p className="text-slate-600 text-sm mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-auto pt-2">
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center justify-center h-10 px-6 rounded-full bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] text-white font-semibold text-sm shadow-md"
                  >
                    Read Article
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
