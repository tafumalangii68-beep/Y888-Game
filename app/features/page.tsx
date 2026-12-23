import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BellRing, Gauge, LayoutGrid, Lock, MousePointerClick, Navigation, RefreshCw, Smartphone, UserCog } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { FeatureCard } from "@/components/FeatureCard";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { RelatedPages } from "@/components/RelatedPages";

export const metadata = pageMetadata({
  title: "Y888 Game Features – Fast & Mobile Friendly",
  description:
    "Explore Y888 Game features: a user-friendly interface, mobile-optimized design, multiple game categories, simple navigation, account tools and regular updates.",
  path: "/features",
});

const top = [
  { icon: MousePointerClick, title: "User-Friendly Interface" },
  { icon: LayoutGrid, title: "Multiple Game Categories" },
  { icon: Gauge, title: "Fast & Smooth Performance" },
  { icon: Lock, title: "Secure Access" },
  { icon: RefreshCw, title: "Regular Updates" },
  { icon: Smartphone, title: "Mobile Optimized" },
];

const detail = [
  {
    icon: MousePointerClick,
    title: "User-Friendly Interface",
    description: "Large touch targets, readable text and a clean home screen mean you can find any game in seconds — even if you are new to mobile gaming.",
  },
  {
    icon: Smartphone,
    title: "Mobile Optimized",
    href: "/how-to-install",
    description: "Screens are designed for portrait phones first. Lightweight graphics help the app stay responsive on mid-range Android devices and mobile data.",
  },
  {
    icon: LayoutGrid,
    title: "Multiple Game Categories",
    href: "/games",
    description: "Slots, Cards, Fishing, Aviator-style crash games, Arcade and Mini Games are grouped into clear categories so you can switch styles quickly.",
  },
  {
    icon: Navigation,
    title: "Simple Navigation",
    description: "A bottom menu and category tabs keep everything one or two taps away. Back buttons behave the way Android users expect.",
  },
  {
    icon: UserCog,
    title: "Account Features",
    href: "/login",
    description: "Register and log in inside the app, manage your profile and review your activity. Protect your account with a strong, unique password.",
  },
  {
    icon: BellRing,
    title: "Regular Updates",
    href: "/download",
    description: "The operator releases updates with fixes and new content. Only update through the verified link on our Download page.",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHeader title="Y888 Game Features" subtitle="Discover what makes Y888 special" crumbs={[{ label: "Features", href: "/features" }]} />

      <section aria-label="Feature highlights" className="mx-auto mt-10 max-w-4xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {top.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <SectionHeading title="Everything You Need in One App" subtitle="A closer look at the features that shape the Y888 experience." />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {detail.map((f) => (
            <FeatureCard key={f.title} {...f} layout="horizontal" />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-4xl px-4 sm:px-6">
        <div className="card relative overflow-hidden px-6 pb-10 text-center">
          <Image
            src="/images/play-smart-banner.webp"
            alt="Golden crown with pink gems on a glowing neon pink light wave"
            width={1600}
            height={533}
            sizes="(min-width:896px) 850px, 92vw"
            className="art art-flat relative -mx-6 h-auto w-[calc(100%+3rem)] max-w-none"
          />
          <h2 className="relative -mt-2 text-3xl font-extrabold sm:text-4xl">
            Play Smart, Play <span className="text-pink text-glow">Y888</span>
          </h2>
          <p className="relative mx-auto mt-3 max-w-lg text-muted">Download the app safely and set your own limits before you start. Browse the{" "}
            <Link href="/games" className="text-pink underline underline-offset-2">Y888 games</Link>, read the <Link href="/faqs" className="text-pink underline underline-offset-2">FAQs</Link> or check our <Link href="/responsible-gaming" className="text-pink underline underline-offset-2">responsible gaming</Link> tips.
          </p>
          <ButtonLink href={siteConfig.apk.downloadUrl} className="relative mt-6">
            Get the APK <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>
      </section>
      <RelatedPages current="/features" />
    </>
  );
}
