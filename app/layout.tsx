import type { Metadata, Viewport } from "next";
import { Roboto_Condensed } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/site";

const font = Roboto_Condensed({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto-condensed",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Y888 Game APK Download for Android | Y888 Game",
    template: "%s | Y888 Game",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: ["Y888 Game", "Y888 Game APK", "Y888 Game Download", "Y888 APK Download", "Y888 Game for Android", "Y888 App Pakistan"],
  formatDetection: { telephone: false },
  robots: { index: true, follow: true },
  verification: { google: "GRsIg1UmK48GHHYDwevJqGhzp6EthGDJ2mmdjN1MqSM" },
};

export const viewport: Viewport = {
  themeColor: "#080609",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-PK" className={font.variable}>
      <body className="min-h-dvh font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-pink focus:px-4 focus:py-2">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: siteConfig.name,
            alternateName: "Y888",
            url: siteConfig.url,
            inLanguage: "en",
          }}
        />
      </body>
    </html>
  );
}
