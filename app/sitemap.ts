import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { practices } from "@/content/practices";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseRoutes = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/practice", priority: 0.9 },
    { path: "/team", priority: 0.8 },
    { path: "/contact", priority: 0.8 },
    { path: "/appointment", priority: 0.7 },
  ];

  const practiceRoutes = practices.map((p) => ({
    path: p.slug,
    priority: 0.9,
  }));

  const routes = [...baseRoutes, ...practiceRoutes];

  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
