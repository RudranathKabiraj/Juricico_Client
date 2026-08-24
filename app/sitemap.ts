import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/practice", priority: 0.9 },
    { path: "/litigation", priority: 0.9 },
    { path: "/debt-recovery", priority: 0.9 },
    { path: "/intellectual-property", priority: 0.9 },
    { path: "/compliance-management", priority: 0.9 },
    { path: "/team", priority: 0.8 },
    { path: "/contact", priority: 0.8 },
    { path: "/appointment", priority: 0.7 },
  ];

  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
