import { business, getSiteUrl } from "@/config";
import { joinUrl } from "@/lib/links";

export const dynamic = "force-static";

export default function sitemap() {
  const baseUrl = getSiteUrl();
  const f = business.features ?? {};

  const allRoutes = [
    { route: "", priority: 1 },
    { route: "/about-us", priority: 0.8 },
    { route: "/blog", priority: 0.8, flag: "blog" },
    { route: "/cases", priority: 0.8, flag: "cases" },
    { route: "/gallery", priority: 0.8, flag: "gallery" },
    { route: "/journals", priority: 0.8, flag: "journals" },
    { route: "/privacy-policy", priority: 0.8, flag: "privacyPage" },
    { route: "/services", priority: 0.8, flag: "services" },
    { route: "/terms-and-conditions", priority: 0.8, flag: "termsPage" },
  ];

  const routes = allRoutes.filter(({ flag }) => {
    if (!flag) return true;
    return f[flag] !== false;
  });

  return routes.map(({ route, priority }) => ({
    url: joinUrl(baseUrl, route),
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority,
  }));
}