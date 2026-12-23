import { siteConfig } from "./site";

export type Faq = { q: string; a: string };

const { apk } = siteConfig;

export const faqs: Faq[] = [
  {
    q: "What is Y888 Game?",
    a: "Y888 Game is a mobile gaming app for Android that brings together several game categories — Slots, Cards, Fishing, Aviator-style crash games and casual Mini Games — in one place. This website is an informational guide to the app. See the full list on our [games page](/games).",
  },
  {
    q: "How do I download the Y888 APK?",
    a: "Open the [Download page](/download) on this site and tap the Download APK button. It takes you to the official Y888 app link. Never download the APK from unknown links shared in chats or ads.",
  },
  {
    q: "Is Y888 available for Android?",
    a: "Yes. Y888 is distributed as an Android APK. Compatibility depends on your device and Android version; the minimum supported version is shown on the [Download page](/download) when it has been verified.",
  },
  {
    q: "How do I install the APK?",
    a: "Download the file, allow installs from that source in your Android settings when prompted, open the downloaded file and tap Install. Our [How to Install](/how-to-install) page walks through each step with pictures.",
  },
  {
    q: "Is Y888 available on iOS?",
    a: "No iOS version is offered through this website. Be careful with any site claiming to offer an iPhone version of Y888.",
  },
  {
    q: "Is the application safe?",
    a: "Install only from the verified link on our [Download page](/download), keep Google Play Protect switched on, check the permissions the app requests, and turn the 'install unknown apps' permission off again after installing. No app can be guaranteed risk-free, so use a strong, unique password and never share OTP codes.",
  },
  {
    q: "Do I need to be 18 or older?",
    a: "Yes. Y888 is intended for adults aged 18+ only. Read our [responsible gaming](/responsible-gaming) tips before you play. Some games may involve real money depending on how the operator runs them — check the laws that apply where you live before taking part.",
  },
  {
    q: "Does Y888 offer a welcome bonus?",
    a: "Promotions are set by the operator and can change at any time. We only display bonus information on this site once it has been verified. Always read the full terms of any offer inside the app.",
  },
  {
    q: "Where can I get support?",
    a: "Use the [Contact page](/contact) to reach us. For account-specific issues (login, balances, transactions), contact the official support channel inside the app, because we cannot access your account.",
  },
  {
    q: "What is the latest version of the Y888 APK?",
    a: `The latest Y888 APK is version ${apk.version}, about ${apk.size}, updated ${apk.updated}. You can get the Y888 app download from our [Download page](/download).`,
  },
  {
    q: "How do I register on Y888 Game?",
    a: "Open the app and tap Register. Enter a +92 phone number or email, choose a password and confirm you are 18 or older. Our [Y888 login and register guide](/login) shows each step.",
  },
  {
    q: "Are y8888, y88 and \"y 888\" the same as Y888 Game?",
    a: "In most cases, yes. People often type y8888 game, y88 apk or y 888 game when they mean Y888. Always check you are downloading the genuine Y888 app from our [Download page](/download).",
  },
];
