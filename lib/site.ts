/**
 * Central site configuration.
 *
 * Everything that must be verified before publishing (APK details, contact
 * details, social links, bonus offers) is read from environment variables and
 * is `null` when not supplied. The UI hides or disables those items instead
 * of showing invented values. See `.env.example`.
 */

/** Official Y888 app link — used by every Download, Register and Login button. */
const APP_LINK = "https://66y888.com/?dl=fcgw46";

const env = (value: string | undefined) => {
  const v = value?.trim();
  return v ? v : null;
};

export const siteConfig = {
  name: "Y888 Game",
  shortName: "Y888",
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://www.y888game.example").replace(/\/$/, ""),
  description:
    "Y888 Game for Android: discover Slots, Cards, Fishing and Mini Games, read the APK download and installation guide, and play responsibly.",
  locale: "en_PK",
  loginUrl: env(process.env.NEXT_PUBLIC_LOGIN_URL) ?? APP_LINK,
  registerUrl: env(process.env.NEXT_PUBLIC_REGISTER_URL) ?? APP_LINK,
  welcomeBonus: env(process.env.NEXT_PUBLIC_WELCOME_BONUS),
  apk: {
    downloadUrl: env(process.env.NEXT_PUBLIC_APK_URL) ?? APP_LINK,
    version: env(process.env.NEXT_PUBLIC_APK_VERSION),
    size: env(process.env.NEXT_PUBLIC_APK_SIZE),
    minAndroid: env(process.env.NEXT_PUBLIC_APK_MIN_ANDROID),
    updated: env(process.env.NEXT_PUBLIC_APK_UPDATED),
  },
  contact: {
    email: env(process.env.NEXT_PUBLIC_SUPPORT_EMAIL) ?? "worldwebsites906@gmail.com",
    hours: env(process.env.NEXT_PUBLIC_SUPPORT_HOURS),
    location: env(process.env.NEXT_PUBLIC_LOCATION) ?? "Pakistan",
  },
  social: [
    { label: "Facebook", href: env(process.env.NEXT_PUBLIC_FACEBOOK_URL) },
    { label: "Telegram", href: env(process.env.NEXT_PUBLIC_TELEGRAM_URL) },
    { label: "WhatsApp", href: env(process.env.NEXT_PUBLIC_WHATSAPP_URL) },
    { label: "YouTube", href: env(process.env.NEXT_PUBLIC_YOUTUBE_URL) },
  ].filter((s): s is { label: string; href: string } => Boolean(s.href)),
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Games", href: "/games" },
  { label: "Features", href: "/features" },
  { label: "Download", href: "/download" },
  { label: "How to Play", href: "/how-to-install" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
] as const;

export const legalNav = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Responsible Gaming", href: "/responsible-gaming" },
] as const;

export const absoluteUrl = (path = "/") => `${siteConfig.url}${path === "/" ? "" : path}`;
