import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.lastUpdated);
  const pages = ["", "/projects", "/journey", "/experience", "/certifications", "/analytics", "/about", "/contact"].map((p) => ({ url: `${site.url}${p}`, lastModified, changeFrequency: "monthly" as const, priority: p === "" ? 1 : p === "/projects" ? 0.9 : 0.7 }));
  return [...pages, ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.8 }))];
}
