/**
 * Internal-linking map. Every page shows a few related pages as image cards
 * (see components/RelatedPages.tsx) and the same images are listed in the
 * sitemap so Google can associate each image with its page.
 */

export type PageInfo = {
  href: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const pages: Record<string, PageInfo> = {
  "/": {
    href: "/",
    title: "Y888 Game Home",
    description: "Start here for an overview of the Y888 Game app, its games and how to get it on Android.",
    image: "/hero/y888-hero-girl.webp",
    imageAlt: "Y888 gaming mascot holding a smartphone with the Y888 app",
  },
  "/about": {
    href: "/about",
    title: "About Y888 Game",
    description: "What the Y888 app is, who it's for and how this independent guide works.",
    image: "/images/controller-crown-3d.webp",
    imageAlt: "Purple neon game controller wearing a golden crown",
  },
  "/games": {
    href: "/games",
    title: "Y888 Games",
    description: "Browse Aviator, Slots, Cards, Fishing, Mini Games and Arcade titles in the Y888 app.",
    image: "/images/treasure-chest-gold.webp",
    imageAlt: "Golden treasure chest full of coins",
  },
  "/features": {
    href: "/features",
    title: "Y888 Features",
    description: "The features that make the Y888 app quick and easy to use on an Android phone.",
    image: "/images/gift-boxes.webp",
    imageAlt: "Pink and purple Y888 gift boxes",
  },
  "/download": {
    href: "/download",
    title: "Y888 APK Download",
    description: "Get the Y888 APK for Android, check the app details and see real app screenshots.",
    image: "/images/download-phone-app.webp",
    imageAlt: "Smartphone showing the Y888 Game app next to a download icon",
  },
  "/how-to-install": {
    href: "/how-to-install",
    title: "How to Install Y888",
    description: "A simple, illustrated step-by-step guide to installing the Y888 APK safely.",
    image: "/install/step-1.webp",
    imageAlt: "Android settings screen illustrating the first Y888 install step",
  },
  "/faqs": {
    href: "/faqs",
    title: "Y888 Game FAQs",
    description: "Quick answers about downloading, installing, logging in and playing Y888.",
    image: "/images/crown-gold.webp",
    imageAlt: "Golden crown with a pink diamond",
  },
  "/contact": {
    href: "/contact",
    title: "Contact Y888 Support",
    description: "Questions about this site, the download or installation? Send us a message.",
    image: "/images/support-headset-neon.webp",
    imageAlt: "Neon support headset",
  },
  "/login": {
    href: "/login",
    title: "Y888 Game Login",
    description: "How to sign in with your phone or email, use code login and fix login problems.",
    image: "/screenshots/y888-app-login.webp",
    imageAlt: "Y888 app login screen with phone number or email and password fields",
  },
  "/responsible-gaming": {
    href: "/responsible-gaming",
    title: "Responsible Gaming",
    description: "Tips for staying in control, setting limits and finding help. 18+ only.",
    image: "/images/play-smart-banner.webp",
    imageAlt: "Play Smart banner with neon game icons",
  },
};

const legal = ["/responsible-gaming", "/faqs", "/contact", "/about"];

/** Which pages to recommend from each page. */
export const relatedMap: Record<string, string[]> = {
  "/": ["/download", "/how-to-install", "/games", "/features"],
  "/about": ["/games", "/features", "/download", "/faqs"],
  "/games": ["/download", "/how-to-install", "/features", "/responsible-gaming"],
  "/features": ["/games", "/download", "/about", "/faqs"],
  "/download": ["/how-to-install", "/faqs", "/games", "/responsible-gaming"],
  "/how-to-install": ["/download", "/login", "/faqs", "/games"],
  "/login": ["/download", "/how-to-install", "/faqs", "/responsible-gaming"],
  "/faqs": ["/how-to-install", "/download", "/login", "/contact"],
  "/contact": ["/faqs", "/how-to-install", "/about", "/responsible-gaming"],
  "/responsible-gaming": ["/faqs", "/contact", "/about", "/download"],
  "/privacy-policy": legal,
  "/terms-and-conditions": legal,
  "/disclaimer": legal,
};

/** Images that appear in each page's own content (related-card images are added in sitemap.ts). */
const games = ["aviator", "slots", "cards", "fishing", "mini-games", "more-games"].map((g) => `/games/${g}.webp`);
const steps = [1, 2, 3, 4, 5, 6].map((n) => `/install/step-${n}.webp`);

export const pageImages: Record<string, string[]> = {
  "/": ["/hero/y888-hero-girl.webp", "/images/controller-crown-3d.webp", "/images/gift-boxes.webp", ...games, "/install/step-2.webp", "/install/step-3.webp", "/install/step-5.webp", "/install/step-6.webp"],
  "/about": ["/images/controller-crown-3d.webp", "/images/gift-boxes.webp"],
  "/games": ["/images/treasure-chest-gold.webp", ...games, "/games/arcade.webp"],
  "/features": ["/images/play-smart-banner.webp"],
  "/download": ["/images/download-phone-app.webp", "/images/crown-gold.webp"],
  "/login": ["/screenshots/y888-app-login.webp"],
  "/how-to-install": steps,
  "/contact": ["/images/support-headset-neon.webp"],
};
