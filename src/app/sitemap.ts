import type { MetadataRoute } from "next";
import { projectsData } from "../data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://sanghyug-portfolio.vercel.app";

  return [
    {
      url: siteUrl,
      lastModified: "2026-11-28",
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectsData.map((project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
      ...(project.slug === "naezzal4zzal" ? { lastModified: "2026-11-28" } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...["", "/naezzal4zzal", "/mom-is-flower", "/spingo"].map((path) => ({
      url: `${siteUrl}/wiki${path}`,
      ...(path === "" || path === "/naezzal4zzal" ? { lastModified: "2026-11-28" } : {}),
      changeFrequency: "monthly" as const,
      priority: path === "/naezzal4zzal" ? 0.9 : 0.7,
    })),
  ];
}
