import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteOrigin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  if (!origin) return [];
  return ["/", "/chapters", "/recruiter", "/research", "/resume", ...projects.map(project => `/projects/${project.slug}`)]
    .map(path => ({ url: new URL(path, origin).href }));
}
