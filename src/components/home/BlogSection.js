import { Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function BlogSection({ blogs = [] }) {
  return (
    <section className="w-full pb-12 pt-16 px-6 bg-white font-sans">
      <div className="max-w-7xl mx-auto">
        {/* --- Header Start: Matches AdvancedMachinesSlider Style --- */}
        <div className="flex justify-center mb-16">
          <div className="relative z-10">
            <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400/30 via-white/10 to-yellow-400/30 rounded-full blur-2xl opacity-100"></div>
            <div className="relative bg-white rounded-full px-12 py-4 shadow-sm text-center">
              <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight">
                Latest{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                  Dental News
                </span>
              </h2>
            </div>
          </div>
        </div>
        {/* --- Header End --- */}

        <div className="flex flex-wrap justify-center gap-8 mb-16">
          {blogs.slice(0, 5).map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] rounded-3xl overflow-hidden transition-all duration-500 bg-white"
              style={{
                boxShadow:
                  "0 8px 20px rgba(0,183,255,0.1), 0 4px 12px rgba(0,0,0,0.05)",
                border: "1px solid rgba(240,240,240,1)",
              }}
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
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center justify-center h-10 px-6 rounded-full bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] text-white font-semibold text-sm shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
                  >
                    Read Blog
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="flex justify-center mt-10 relative z-30">
        <Link
          href="/services"
          className="inline-flex items-center justify-center h-[50px] px-7 rounded-[28px] font-semibold text-slate-900 bg-white border border-[#00B7FF] shadow-[0_0px_24px_rgba(17,202,183,0.30)] transition-all"
        >
          Read All Blogs
        </Link>
      </div>
    </section>
  );
}
