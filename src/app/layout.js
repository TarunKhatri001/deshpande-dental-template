import React from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import websiteData from "@/data/websiteData.json";
import { business } from "@/config";
import { whatsappUrl, telUrl } from "@/lib/links";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(business.seo.siteUrl),
  title: {
    default: websiteData.siteMetadata.title,
    template: `%s | ${websiteData.siteMetadata.title.split("|")[0].trim()}`,
  },
  description: websiteData.siteMetadata.description,
  keywords: websiteData.siteMetadata.keywords,
  alternates: {
    canonical: "./",
  },
  openGraph: {
    title: websiteData.siteMetadata.title,
    description: websiteData.siteMetadata.description,
    url: business.seo.siteUrl,
    siteName: business.seo.siteName,
    images: [
      {
        url: business.seo.ogImage,
        width: 1200,
        height: 630,
        alt: business.seo.ogImageAlt,
      },
    ],
    locale: business.identity.locale,
    type: "website",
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
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  const whatsappHref = business.contact.whatsapp
    ? whatsappUrl(business.contact.whatsapp)
    : undefined;
  const telHref = business.contact.phone
    ? telUrl(business.contact.phone.tel)
    : undefined;

  const brandVars = business.theme
    ? {
        "--brand-primary": business.theme.colors.primary,
        "--brand-secondary": business.theme.colors.secondary,
        "--brand-ink": business.theme.colors.ink,
        "--brand-ink-heading": business.theme.colors.inkHeading,
        "--brand-ink-dark": business.theme.colors.inkDark,
        "--brand-accent": business.theme.colors.accent,
        "--brand-highlight": business.theme.colors.highlight,
      }
    : undefined;

  return (
    <html lang="en" style={brandVars}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased relative`}
      >
        <Header business={business} whatsappHref={whatsappHref} />
        <main>{children}</main>
        <Footer
          business={business}
          whatsappHref={whatsappHref}
          telHref={telHref}
          branches={websiteData.branches}
        />
      </body>
    </html>
  );
}
