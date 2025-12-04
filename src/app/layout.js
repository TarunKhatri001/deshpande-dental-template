import React from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import websiteData from "@/data/websiteData.json";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: websiteData.siteMetadata.title,
    template: `%s | ${websiteData.siteMetadata.title.split("|")[0].trim()}`,
  },
  description: websiteData.siteMetadata.description,
  keywords: websiteData.siteMetadata.keywords,
  openGraph: {
    title: websiteData.siteMetadata.title,
    description: websiteData.siteMetadata.description,
    url: websiteData.siteMetadata.siteUrl,
    siteName: websiteData.siteMetadata.title,
    images: [
      { url: websiteData.siteMetadata.ogImage, width: 1200, height: 630 },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased relative`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
