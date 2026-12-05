import type { MetadataRoute } from "next";
import { absoluteUrl, legalNav, mainNav } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const main = mainNav.map((n) => ({
    url: absoluteUrl(n.href),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: n.href === "/" ? 1 : n.href === "/download" ? 0.9 : 0.8,
  }));
  const legal = legalNav.map((n) => ({ url: absoluteUrl(n.href), lastModified, changeFrequency: "yearly" as const, priority: 0.3 }));
  return [...main, ...legal];
}
