import React from "react";
import websiteData from "@/data/websiteData.json";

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

// ---------------------------------------------------------
// 1. STATIC METADATA (Generated at Build Time)
// ---------------------------------------------------------
export const metadata = {
  title: websiteData.siteMetadata.title,
  description: websiteData.siteMetadata.description,
  keywords: websiteData.siteMetadata.keywords,
  // IMPORTANT for SSG: Defines the base URL for social images
  metadataBase: new URL(websiteData.siteMetadata.siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: websiteData.siteMetadata.title,
    description: websiteData.siteMetadata.description,
    url: websiteData.siteMetadata.siteUrl,
    siteName: "Deshpande Dental Care",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: websiteData.siteMetadata.ogImage, // e.g., "/assets/og-image.jpg"
        width: 1200,
        height: 630,
        alt: "Deshpande Dental Care Clinic Solapur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: websiteData.siteMetadata.title,
    description: websiteData.siteMetadata.description,
    images: [websiteData.siteMetadata.ogImage],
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
    "@type": "Dentist",
    name: websiteData.siteMetadata.title,
    image: `${websiteData.siteMetadata.siteUrl}${websiteData.siteMetadata.ogImage}`,
    url: websiteData.siteMetadata.siteUrl,
    telephone: "+918999730030",
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: "131, Siddheshwar Peth, Civil Chowk",
      addressLocality: "Solapur",
      postalCode: "413003",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "17.6599",
      longitude: "75.9064",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "20:00",
      },
    ],
  };

  return (
    <>
      {/* For SSG, this script is injected into the static HTML 
        during the build process. It creates no client-side overhead. 
      */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main>
        <HeroSlider slides={websiteData.heroSlider} />
        <Hero data={websiteData.hero} />
        <ServicesSlider services={websiteData.services} />
        <DoctorsSection doctors={websiteData.doctors} />
        <AdvancedMachinesSlider machines={websiteData.machines} />
        <Branches branches={websiteData.branches} />
        <Cases cases={websiteData.cases} />
        <BlogSection blogs={websiteData.blogs} />
        <TestimonialSlider testimonials={websiteData.testimonials} />
      </main>
    </>
  );
}
