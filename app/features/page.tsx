import Image from "next/image";
import { ArrowRight, BellRing, Gauge, LayoutGrid, Lock, MousePointerClick, Navigation, RefreshCw, Smartphone, UserCog } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { FeatureCard } from "@/components/FeatureCard";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Y888 Game Features – Fast, Simple & Mobile Optimized",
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
    description: "Screens are designed for portrait phones first. Lightweight graphics help the app stay responsive on mid-range Android devices and mobile data.",
  },
  {
    icon: LayoutGrid,
    title: "Multiple Game Categories",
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
    description: "Register and log in inside the app, manage your profile and review your activity. Protect your account with a strong, unique password.",
  },
  {
    icon: BellRing,
    title: "Regular Updates",
    description: "The operator releases updates with fixes and new content. Only update through the verified link on our Download page.",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHeader title="Y888 Features" subtitle="Discover what makes Y888 special" crumbs={[{ label: "Features", href: "/features" }]} />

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
        <div className="card relative overflow-hidden px-6 pt-6 pb-10 text-center">
          <div
            className="absolute inset-x-0 bottom-0 h-40"
            style={{ background: "radial-gradient(ellipse at bottom, rgb(240 0 232 / .35), transparent 70%)" }}
            aria-hidden
          />
          <Image src="/images/crown.webp" alt="Golden Y888 crown" width={300} height={220} sizes="160px" className="relative mx-auto h-auto w-40" />
          <h2 className="relative mt-2 text-3xl font-extrabold sm:text-4xl">
            Play Smart, Play <span className="text-pink text-glow">Y888</span>
          </h2>
          <p className="relative mx-auto mt-3 max-w-lg text-muted">Download the app safely and set your own limits before you start.</p>
          <ButtonLink href="/download" className="relative mt-6">
            Get the APK <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
