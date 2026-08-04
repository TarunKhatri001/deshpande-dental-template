import Head from "next/head"; // Import Head for SEO
import { Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import websiteData from "../../data/websiteData.json";

export default function Blogs({ openedBlog }) {
  const blogPosts = websiteData.blogs;

  return (
    <>
      {/* SEO Metadata: 
         Only render this if we are on the main Blog List page (not inside a specific article).
         If 'openedBlog' exists, we assume this component is just a "Related Posts" section.
      */}
      {!openedBlog && (
        <Head>
          <title>Dental Health Blog | Deshpande Dental Care Solapur</title>
          <meta
            name="description"
            content="Read expert dental advice from Dr. Varun and Dr. Rucha Deshpande. Articles on Dental Implants, Root Canals, Oral Hygiene, and patient case studies in Solapur."
          />
        </Head>
      )}

      <section className="w-full mx-auto px-6 py-12 pb-20 font-sans bg-white">
        <div className="flex justify-center mb-12 md:mb-16">
          <div className="relative z-10">
            <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400/30 via-white/10 to-yellow-400/30 rounded-full blur-2xl opacity-100"></div>
            <div className="relative bg-white rounded-full px-8 md:px-12 py-3 md:py-4 shadow-sm text-center">
              {openedBlog ? (
                <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight">
                  More{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                    Blogs
                  </span>
                </h2>
              ) : (
                <h2 className="text-2xl md:text-4xl font-extrabold text-[#082F3E] tracking-tight">
                  All{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] to-[#11CAB7]">
                    Blogs
                  </span>
                </h2>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {blogPosts.map((post) => {
            // Skip the currently opened blog if this is used as a "Related Posts" section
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
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center justify-center h-10 px-6 rounded-full bg-gradient-to-r from-[#00B7FF] to-[#11CAB7] text-white font-bold text-sm"
                  >
                    Read Blog
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
