import { getSiteUrl } from "@/config";

export const dynamic = "force-static";

export default function sitemap() {
  const baseUrl = getSiteUrl();

  const routes = [
    "",
    "/about-us",
    "/blog",
    "/branches",
    "/cases",
    "/gallery",
    "/journals",
    "/machines",
    "/privacy-policy",
    "/services",
    "/terms-and-conditions",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  return [...routes];
}