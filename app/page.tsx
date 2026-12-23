import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Gamepad2, Gift, Layers, MousePointerClick, ShieldCheck, Smartphone, Zap } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FeatureCard } from "@/components/FeatureCard";
import { GameCard } from "@/components/GameCard";
import { JsonLd } from "@/components/JsonLd";
import { RelatedPages } from "@/components/RelatedPages";
import { SectionHeading } from "@/components/SectionHeading";
import {
  AppScreenshotsSection,
  FinalThoughtsSection,
  GameCategoriesSection,
  QuickInstallSection,
  SafetyLoginSection,
  SearchTermsSection,
  TipsSection,
  WhyY888Section,
} from "@/components/home/HomeContent";
import { faqs } from "@/lib/faqs";
import { brandAlternateNames } from "@/lib/keywords";
import { homeGames } from "@/lib/games";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata = {
  ...pageMetadata({
    title: "Y888 Game Download Apk New Earning App in Pakistan",
    description:
      "Y888 Game for Android: explore Slots, Cards, Fishing, Aviator and Mini Games, plus a safe Y888 APK download and installation guide for players in Pakistan.",
    path: "/",
  }),
  title: { absolute: "Y888 Game Download Apk New Earning App in Pakistan" },
};

const highlights = [
  { icon: Zap, label: ["Fast &", "Smooth"] },
  { icon: ShieldCheck, label: ["Secure", "Access"] },
  { icon: Smartphone, label: ["Android", "Compatible"] },
];

const features = [
  { icon: Layers, title: "Multiple Games", href: "/games", description: "Slots, Cards, Fishing, Aviator and more in one app." },
  {
    icon: Gift,
    title: "Welcome Bonus",
    href: "/login",
    description: siteConfig.welcomeBonus ?? "Offers change often — check the app for current, verified promotions and their terms.",
  },
  { icon: MousePointerClick, title: "Easy to Use", href: "/features", description: "A simple, user-friendly layout built for one-handed play." },
  { icon: ShieldCheck, title: "Safe & Secure", href: "/how-to-install", description: "Install only from verified links, keep Play Protect on and use a strong password." },
];

export default function HomePage() {
  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden">
        <div className="bg-dots absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
        <div
          className="absolute top-0 right-[-10%] h-[620px] w-[620px] rounded-full opacity-70"
          style={{ background: "radial-gradient(closest-side, rgb(240 0 232 / .28), rgb(139 0 255 / .1) 60%, transparent)" }}
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 pt-8 pb-10 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pt-12 lg:pb-14">
          <div className="text-center lg:text-left">
            <p className="inline-flex items-center gap-2 rounded-full border border-line/70 bg-pink/10 px-3.5 py-1.5 text-[13px] font-semibold text-fg">
              <Gamepad2 className="size-4 text-pink" aria-hidden />
              Y888 Gaming Platform
            </p>
            <h1 className="mt-5 text-[34px] leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-[52px]">
              <span className="text-pink text-glow">Y888</span> Game Download Apk{" "}
              <br className="hidden sm:block" />
              New Earning App in Pakistan
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-muted lg:mx-0">
              Enjoy a wide range of exciting games including Slots, Cards, Fishing and Mini Games with smooth performance on your Android device.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
              <ButtonLink href={siteConfig.apk.downloadUrl} className="px-6">
                <Download className="size-4" aria-hidden />
                Download APK
              </ButtonLink>
              <ButtonLink href="/games" variant="dark" className="px-6">
                Explore Games
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>

            <ul className="mx-auto mt-9 grid max-w-md grid-cols-3 divide-x divide-fg/10 lg:mx-0">
              {highlights.map(({ icon: Icon, label }) => (
                <li key={label.join(" ")} className="flex flex-col items-center gap-2 px-2 sm:flex-row sm:gap-3 sm:px-4 sm:first:pl-0">
                  <span className="icon-tile size-11 shrink-0 rounded-full">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="text-[14px] leading-tight font-semibold text-fg">
                    {label[0]}
                    <br />
                    {label[1]}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[400px] sm:max-w-[520px] lg:max-w-[600px]">
            <Image
              src="/hero/y888-hero-girl.webp"
              alt="Y888 gaming mascot in a black and pink jacket holding a smartphone with the Y888 app, with a gold crown, chips and coins"
              width={1000}
              height={1000}
              preload
              fetchPriority="high"
              sizes="(min-width:1024px) 600px, (min-width:640px) 520px, 92vw"
              className="art h-auto w-full"
            />
          </div>
        </div>
      </section>

      {/* ---------------- Feature cards ---------------- */}
      <section aria-labelledby="why-heading" className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="why-heading" className="sr-only">
          Why play Y888 Game
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} layout="horizontal" />
          ))}
        </div>
      </section>

      {/* ---------------- Popular games ---------------- */}
      <section aria-labelledby="popular-heading" className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="popular-heading" className="text-[26px] font-extrabold tracking-tight sm:text-[32px]">
            Popular Games on <span className="text-pink text-glow">Y888</span>
          </h2>
          <ButtonLink href="/games" variant="outline" className="!min-h-9 !rounded-full !px-4 !text-[13px]">
            View All Games <ArrowRight className="size-3.5" aria-hidden />
          </ButtonLink>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {homeGames.map((g) => (
            <GameCard key={g.slug} game={g} />
          ))}
        </div>
      </section>

      {/* ---------------- About / SEO copy ---------------- */}
      <section aria-labelledby="about-heading" className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <div className="card grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 id="about-heading" className="text-[26px] font-extrabold tracking-tight sm:text-[32px]">
              What is <span className="text-pink text-glow">Y888</span> Game?
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Y888 Game is an Android app that puts a handful of popular game types in one place. Instead of keeping five different apps on
              your phone, you open Y888 and pick whatever you feel like: a quick Aviator round, a few spins on the slots, a card table or a
              colourful fishing game.
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              It&apos;s built for phones first. The buttons are big enough to tap with your thumb, the menus are short, and most games open in a
              few seconds on a decent connection. Because it isn&apos;t on the Google Play Store, you install it as an APK file. That&apos;s why
              we&apos;ve put together a proper Y888 Game download and installation guide on this site.
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              One thing we want to be upfront about: this is an independent information site. We explain how the app works and how to install
              it safely, but we don&apos;t run the games or handle anyone&apos;s account. Y888 is meant for adults aged 18 and over, so please read
              our <Link href="/responsible-gaming" className="text-pink underline underline-offset-2">responsible gaming</Link> page before you
              start.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/about" variant="outline">
                About Y888
              </ButtonLink>
              <ButtonLink href="/how-to-install" variant="dark">
                Installation Guide <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
          </div>
          <Image
            src="/images/controller-crown-3d.webp"
            alt="Purple neon game controller wearing a golden crown"
            width={800}
            height={700}
            sizes="(min-width:1024px) 440px, 90vw"
            className="art mx-auto h-auto w-full max-w-[440px]"
          />
        </div>
      </section>

      <AppScreenshotsSection />
      <GameCategoriesSection />
      <QuickInstallSection />
      <WhyY888Section />
      <SafetyLoginSection />
      <TipsSection />

      {/* ---------------- FAQ preview ---------------- */}
      <section aria-label="Y888 Game FAQs" className="mx-auto mt-16 max-w-3xl px-4 sm:px-6">
        <SectionHeading title="Y888 Game FAQs" subtitle="Quick answers to the questions we hear most often." />
        <div className="mt-8">
          <FaqAccordion items={faqs.slice(0, 6)} withSchema={false} />
        </div>
        <p className="mt-6 text-center">
          <Link href="/faqs" className="font-semibold text-pink hover:underline">
            See all FAQs →
          </Link>
        </p>
      </section>

      <SearchTermsSection />
      <FinalThoughtsSection />

      <RelatedPages current="/" />

      {/* ---------------- CTA ---------------- */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <CtaBanner
          title="Join the Y888 Gaming Community and Enjoy the Best Games!"
          text="Get the Android app, follow the safe installation steps and start exploring."
          image="/images/gift-boxes.webp"
          imageAlt="Pink and purple Y888 gift boxes"
          imageW={640}
          imageH={552}
          action={
            <ButtonLink href={siteConfig.apk.downloadUrl}>
              Download APK <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          }
        />
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
          alternateName: brandAlternateNames,
          logo: absoluteUrl("/brand/y888-logo-240.webp"),
          contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: siteConfig.contact.email, areaServed: "PK" },
        }}
      />
    </>
  );
}
