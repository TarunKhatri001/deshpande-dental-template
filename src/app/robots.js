import { getSiteUrl } from "@/config";
import { joinUrl } from "@/lib/links";

export const dynamic = "force-static";

export default function robots() {
  const baseUrl = getSiteUrl();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/private/",
    },
    sitemap: joinUrl(baseUrl, "/sitemap.xml"),
  };
}