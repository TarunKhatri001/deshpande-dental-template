import React from "react";
import websiteData from "@/data/websiteData.json";
import { business } from "@/config";
import { joinUrl } from "@/lib/links";

// Components
import Hero from "../components/home/Hero";
import HeroSlider from "../components/home/HeroSlider";
import ServicesSlider from "../components/home/ServicesSlider";
import DoctorsSection from "../components/home/DoctorsSection";
import AdvancedMachinesSlider from "../components/home/AdvancedMachinesSlider";
import TestimonialSlider from "../components/home/TestimonialSlider";
import BlogSection from "../components/home/BlogSection";
import Branches from "../components/home/Branches";
import Cases from "@/components/home/Cases";

const f = business.features ?? {};

// ---------------------------------------------------------
// 1. STATIC METADATA (Generated at Build Time)
// ---------------------------------------------------------
export const metadata = {
  title: websiteData.siteMetadata.title,
  description: websiteData.siteMetadata.description,
  keywords: websiteData.siteMetadata.keywords,
  // IMPORTANT for SSG: Defines the base URL for social images
  metadataBase: new URL(business.seo.siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: websiteData.siteMetadata.title,
    description: websiteData.siteMetadata.description,
    url: business.seo.siteUrl,
    siteName: business.seo.siteName,
    locale: business.identity.locale,
    type: "website",
    images: [
      {
        url: business.seo.ogImage,
        width: 1200,
        height: 630,
        alt: business.seo.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: websiteData.siteMetadata.title,
    description: websiteData.siteMetadata.description,
    images: [business.seo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function HomePage() {
  // ---------------------------------------------------------
  // 2. JSON-LD STRUCTURED DATA (Baked into HTML at Build Time)
  // ---------------------------------------------------------
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": business.localSeo.schemaType,
    name: business.seo.siteName,
    image: joinUrl(business.seo.siteUrl, business.seo.ogImage),
    url: business.seo.siteUrl,
    telephone: business.contact.phone?.tel,
    priceRange: business.localSeo.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.localSeo.address.streetAddress,
      addressLocality: business.localSeo.address.addressLocality,
      postalCode: business.localSeo.address.postalCode,
      addressCountry: business.localSeo.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.localSeo.geo.latitude,
      longitude: business.localSeo.geo.longitude,
    },
    openingHoursSpecification: business.hours
      ? [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: business.hours.dayOfWeek,
            opens: business.hours.opens,
            closes: business.hours.closes,
          },
        ]
      : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main>
        <HeroSlider slides={websiteData.heroSlider} />
        <Hero data={websiteData.hero} />
        {f.services !== false && <ServicesSlider services={websiteData.services} />}
        {f.doctors !== false && <DoctorsSection doctors={websiteData.doctors} />}
        {f.machines !== false && <AdvancedMachinesSlider machines={websiteData.machines} />}
        {f.branches !== false && <Branches branches={websiteData.branches} city={business.identity.city} />}
        {f.cases !== false && <Cases cases={websiteData.cases} />}
        {f.blog !== false && <BlogSection blogs={websiteData.blogs} />}
        {f.testimonials !== false && <TestimonialSlider testimonials={websiteData.testimonials} />}
      </main>
    </>
  );
}