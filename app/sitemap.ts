import type { MetadataRoute } from "next";
import { allScreenshots } from "@/lib/screenshots";
import { pageImages, pages, relatedMap } from "@/lib/related";
import { absoluteUrl, extraNav, legalNav, mainNav } from "@/lib/site";

/** Images on a page: its own artwork + related-page cards (+ screenshots where shown). */
function imagesFor(href: string) {
  const own = pageImages[href] ?? [];
  const related = (relatedMap[href] ?? []).map((h) => pages[h]?.image).filter(Boolean);
  // The homepage and Download page both show all five app screenshots.
  const shots = href === "/" || href === "/download" ? allScreenshots.map((s) => s.src) : [];
  return [...new Set([...own, ...related, ...shots])].map((src) => absoluteUrl(src));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const main = mainNav.map((n) => ({
    url: absoluteUrl(n.href),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: n.href === "/" ? 1 : n.href === "/download" ? 0.9 : 0.8,
    images: imagesFor(n.href),
  }));
  const extra = extraNav.map((n) => ({
    url: absoluteUrl(n.href),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
    images: imagesFor(n.href),
  }));
  const legal = legalNav.map((n) => ({
    url: absoluteUrl(n.href),
    lastModified,
    changeFrequency: "yearly" as const,
    priority: 0.3,
    images: imagesFor(n.href),
  }));
  return [...main, ...extra, ...legal];
}
