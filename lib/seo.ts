import type { Metadata } from "next";
import { brandKeywords, pageKeywords } from "./keywords";
import { absoluteUrl, siteConfig } from "./site";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: string;
  /** Extra keywords on top of the brand + page defaults from lib/keywords.ts. */
  keywords?: string[];
};

export function pageMetadata({ title, description, path, image = "/images/og-y888.jpg", keywords = [] }: PageSeo): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    keywords: [...new Set([...(pageKeywords[path] ?? []), ...keywords, ...brandKeywords])],
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [{ url: image, width: 1200, height: 630, alt: "Y888 Game Download Apk New Earning App in Pakistan" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
