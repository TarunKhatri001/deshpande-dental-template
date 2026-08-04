export const dynamic = "force-static";

export default function robots() {
  const baseUrl = "https://www.deshpandedental.com/";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/private/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}