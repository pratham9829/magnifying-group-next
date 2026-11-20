import type { MetadataRoute } from "next";
import { branches } from "@/data/branches";
import { solutions } from "@/data/solutions";
import { absUrl, SERVICE_PATHS } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  type Entry = MetadataRoute.Sitemap[number];
  const page = (path: string, priority: number, changeFrequency: Entry["changeFrequency"] = "monthly"): Entry => ({
    url: absUrl(path),
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    page("/services", 0.9),
    ...SERVICE_PATHS.map((s) => page(`/services/${s}`, 0.9)),
    ...solutions.map((s) => page(`/solutions/${s.slug}`, 0.7)),
    page("/hospitality", 0.8),
    page("/branches", 0.8),
    ...branches.map((b) => page(`/branches/${b.slug}`, 0.8)),
    page("/our-work", 0.7),
    page("/about", 0.6),
    page("/team", 0.5),
    page("/contact", 0.8),
    page("/faqs", 0.5),
    page("/careers", 0.4),
  ];
}
