/**
 * SEO keywords. Used for the <meta name="keywords"> tag on every page and for
 * schema alternate names. Visible page copy uses these terms in natural
 * sentences only (no keyword lists), because keyword stuffing hurts ranking.
 */

/** Core brand terms, added to every page. */
export const brandKeywords = [
  "Y888 Game",
  "Y888 Game Pakistan",
  "Y888 APK",
  "Y888 Game Download",
  "Y888 App",
  "Y888 Login",
  "Y888 Register",
  "Y888 Game 2026",
];

/** Common misspellings and spacing variants people type into search. */
export const spellingVariants = ["y8888 game", "y8888 apk", "y88 game", "y88 apk", "y 888 game", "y 888 apk", "y 88 app", "y 8888 app"];

/** Brand names for schema.org alternateName. */
export const brandAlternateNames = ["Y888", "Y888 App", "Y888 Game Pakistan", "Y8888", "Y88", "Y 888"];

/** Extra, page-specific terms. */
export const pageKeywords: Record<string, string[]> = {
  "/": [
    "Y888 Game APK Download",
    "Y888 App Download",
    "Y888 Game Online",
    "Y888 Online Game Pakistan",
    "Y888 Latest Version",
    ...spellingVariants,
  ],
  "/login": ["Y888 Game Login", "Y888 Login Pakistan", "Y888 Register", "Y888 Game Registration", "Y888 Sign Up", "y888 login", "y88 login"],
  "/download": [
    "Y888 APK Download",
    "Y888 Game APK Download",
    "Y888 App Download",
    "Y888 Latest Version",
    "Y888 APK 2026",
    "y888 download",
    "y8888 apk",
    "y88 apk",
  ],
  "/how-to-install": ["How to Install Y888 APK", "Y888 APK Install", "Y888 App Install Android", "y888 apk install"],
  "/games": ["Y888 Games", "Y888 Game Online", "Y888 Online Game Pakistan", "Y888 Aviator", "Y888 Slots", "Y888 Fishing Game", "y888 game online"],
  "/features": ["Y888 Features", "Y888 App Features", "Y888 Game Android"],
  "/about": ["About Y888 Game", "What is Y888 Game", "Y888 Game Pakistan"],
  "/faqs": ["Y888 FAQs", "Y888 Game Questions", "Is Y888 Safe", "Y888 Latest Version", "y8888 game", "y88 game"],
  "/contact": ["Y888 Contact", "Y888 Support", "Y888 Customer Service"],
  "/responsible-gaming": ["Y888 Responsible Gaming", "Play Y888 Safely"],
};
