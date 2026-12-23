import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Gem, HeartHandshake, LifeBuoy, Rocket, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaBanner } from "@/components/CtaBanner";
import { FeatureCard } from "@/components/FeatureCard";
import { SectionHeading } from "@/components/SectionHeading";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { RelatedPages } from "@/components/RelatedPages";

export const metadata = pageMetadata({
  title: "About Y888 Game – Android Gaming Platform",
  description:
    "Learn about Y888 Game: what the Android app offers, our purpose, a platform overview, why players choose Y888 and our approach to responsible entertainment.",
  path: "/about",
});

const why = [
  { icon: Gem, title: "Premium Quality", href: "/features", description: "Polished visuals and clean menus across every game category." },
  { icon: ShieldCheck, title: "Secure & Safe", href: "/download", description: "Clear guidance on safe downloads and account protection." },
  { icon: Rocket, title: "Fast Performance", href: "/games", description: "Lightweight screens built to load quickly on mobile data." },
  { icon: LifeBuoy, title: "Helpful Support", href: "/login", description: "Contact options and step-by-step help when you need it." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="bg-dots absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 pt-8 pb-10 sm:px-6 lg:grid-cols-2 lg:pt-12">
          <div className="text-center lg:text-left">
            <Breadcrumbs items={[{ label: "About", href: "/about" }]} align="left" />
            <h1 className="mt-5 text-[38px] leading-tight font-extrabold tracking-tight sm:text-5xl">
              About <span className="text-pink text-glow">Y888</span> Game
            </h1>
            <p className="mt-2 text-xl font-semibold text-fg/90">Your Ultimate Gaming Platform</p>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted lg:mx-0">
              Y888 is a mobile gaming platform that brings popular entertainment to your Android device. With a wide variety of games and a
              smooth interface, Y888 is designed for players who love fun and excitement — and who want to stay in control while they play.
            </p>
            <ul className="mx-auto mt-6 inline-flex flex-col gap-3 text-left lg:mx-0">
              {["Amazing Gaming Experience", "User-Friendly Interface", "Regular Updates"].map((t) => (
                <li key={t} className="flex items-center gap-2.5 font-medium text-fg">
                  <CheckCircle2 className="size-5 text-pink" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>
          <Image
            src="/images/controller-crown-3d.webp"
            alt="Glowing purple game controller with a golden crown representing Y888"
            width={800}
            height={700}
            preload
            sizes="(min-width:1024px) 560px, 90vw"
            className="art mx-auto h-auto w-full max-w-[560px]"
          />
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6">
        <article className="card p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold">Introduction</h2>
          <p className="mt-3 leading-relaxed text-muted">
            Y888 Game started from a simple idea: put the most popular mobile game styles into one easy app. Instead of installing several
            different apps, players can open Y888 and switch between Slots, Cards, Fishing, Aviator-style rounds and quick Mini Games in a
            couple of taps. This website is an independent information hub that explains the app, how to download it safely and how to use it. Start with the{" "}
            <Link href="/games" className="text-pink underline underline-offset-2">Y888 games</Link>, see the{" "}
            <Link href="/features" className="text-pink underline underline-offset-2">app features</Link>, or go straight to the{" "}
            <Link href="/download" className="text-pink underline underline-offset-2">Y888 APK download</Link>.
          </p>
        </article>

        <div className="grid gap-6 md:grid-cols-2">
          <article className="card p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold">Our Purpose</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Our goal is to give Android users clear, honest information: what the games are, what the app requires, and how to install it
              without putting their device at risk. We avoid exaggerated promises and only publish details — like APK versions or bonuses —
              once they have been verified.
            </p>
          </article>
          <article className="card p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold">Platform Overview</h2>
            <ul className="mt-3 space-y-2 text-muted">
              <li>• Android app distributed as an APK file</li>
              <li>• Several game categories in one place</li>
              <li>• Account login and registration inside the app</li>
              <li>• Mobile-first design with simple navigation</li>
              <li>• Content and games updated by the operator over time</li>
            </ul>
          </article>
        </div>
      </div>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <SectionHeading title="Why Choose Y888?" />
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {why.map((w) => (
            <FeatureCard key={w.title} {...w} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-5xl px-4 sm:px-6">
        <article className="card flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:p-8">
          <span className="icon-tile size-16 shrink-0">
            <HeartHandshake className="size-8" aria-hidden />
          </span>
          <div>
            <h2 className="text-2xl font-extrabold">Responsible Entertainment</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Games should be fun, not a source of stress. Y888 is for adults aged 18 and over. Set time and spending limits before you play,
              take regular breaks, and never play to recover losses. If gaming stops being enjoyable, step away and reach out for support.
            </p>
            <ButtonLink href="/responsible-gaming" variant="outline" className="mt-5">
              Responsible Gaming Guide <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          </div>
        </article>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <CtaBanner
          title="Join the Y888 Gaming Community and Enjoy the Best Games!"
          image="/images/gift-boxes.webp"
          imageAlt="Y888 gift boxes"
          imageW={640}
          imageH={552}
          action={
            <ButtonLink href={siteConfig.apk.downloadUrl}>
              Download APK <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          }
        />
      </section>
      <RelatedPages current="/about" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About Y888 Game",
          description: "What the Y888 Game app is, who it's for and how this independent guide works.",
          url: absoluteUrl("/about"),
          inLanguage: "en-PK",
          isPartOf: { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
        }}
      />
    </>
  );
}
