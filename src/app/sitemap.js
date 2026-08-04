import { business, getSiteUrl } from "@/config";

export const dynamic = "force-static";

export default function sitemap() {
  const baseUrl = getSiteUrl();
  const f = business.features ?? {};

  const allRoutes = [
    { route: "", priority: 1 },
    { route: "/about-us", priority: 0.8 },
    { route: "/blog", priority: 0.8, flag: "blog" },
    // /branches and /machines still included — no index pages exist,
    // but the entries match the Phase 1 baseline. Phase 7.5 will
    // remove them explicitly.
    { route: "/branches", priority: 0.8 },
    { route: "/cases", priority: 0.8, flag: "cases" },
    { route: "/gallery", priority: 0.8, flag: "gallery" },
    { route: "/journals", priority: 0.8, flag: "journals" },
    { route: "/machines", priority: 0.8 },
    { route: "/privacy-policy", priority: 0.8, flag: "privacyPage" },
    { route: "/services", priority: 0.8, flag: "services" },
    { route: "/terms-and-conditions", priority: 0.8, flag: "termsPage" },
  ];

  const routes = allRoutes.filter(({ flag }) => {
    if (!flag) return true; // always included (or to be removed in 7.5)
    return f[flag] !== false;
  });

  return routes.map(({ route, priority }) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority,
  }));
}