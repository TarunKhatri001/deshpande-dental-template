import React from "react";
import ReactMarkdown from "react-markdown";
import websiteData from "@/data/websiteData.json";
import { business } from "@/config";

export const metadata = {
  title: `Terms and Conditions | ${business.identity.name}`,
  description: `Terms and Conditions for ${business.identity.name}${business.identity.nameSuffix ? " " + business.identity.nameSuffix : ""}.`,
};

export default function TermsAndConditions() {
  const { title, lastUpdated, content } = websiteData.termsAndConditions;

  return (
    <section className="w-full bg-white py-16 px-6 font-sans min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#082F3E] mb-4">
            {title}
          </h1>
          <p className="text-slate-500 text-sm font-medium">
            Last Updated: {lastUpdated}
          </p>
        </div>

        {/* Markdown Content */}
        <article className="prose prose-lg max-w-none prose-slate prose-headings:font-bold prose-headings:text-[#082F3E] prose-a:text-[#009EDB] prose-strong:text-[#082F3E] bg-slate-50 p-8 md:p-12 rounded-[2rem] border border-slate-100 shadow-sm">
          <ReactMarkdown>{content}</ReactMarkdown>
        </article>
      </div>
    </section>
  );
}
