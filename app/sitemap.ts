import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { getProjects } from "@/lib/projects";
import { projectsForSkill, skillEntries } from "@/lib/skill-projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl.replace(/\/$/, "");
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/projects`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/coding`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/about`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/resume`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/certificate`, lastModified, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/contact`, lastModified, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/legal`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = getProjects().map((project) => ({
    url: `${base}/projects/${project.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // Only skills that actually resolve to a case study are worth indexing.
  const skillRoutes: MetadataRoute.Sitemap = skillEntries()
    .filter((entry) => projectsForSkill(entry.item).length > 0)
    .map((entry) => ({
      url: `${base}/skills/${entry.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    }));

  return [...staticRoutes, ...projectRoutes, ...skillRoutes];
}
