import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaBanner } from "@/components/CtaBanner";
import { GameCard } from "@/components/GameCard";
import { GameFilter } from "@/components/GameFilter";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { gameCategories, games } from "@/lib/games";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { RelatedPages } from "@/components/RelatedPages";

export const metadata = pageMetadata({
  title: "Y888 Games: Aviator, Slots, Cards & Fishing",
  description:
    "Browse the Y888 Game collection: Aviator, Slots, Cards, Fishing, Arcade and Mini Games. Filter by category and learn how each game works before you play.",
  path: "/games",
});

export default function GamesPage() {
  return (
    <>
      <PageHeader pageType="CollectionPage" title="Y888 Game Collection" subtitle="Explore our amazing collection of games" crumbs={[{ label: "Games", href: "/games" }]} />

      <section className="mx-auto mt-10 max-w-3xl px-4 text-center sm:px-6">
        <h2 className="sr-only">Introduction to Y888 games</h2>
        <p className="leading-relaxed text-muted">
          The Y888 Game app groups its titles into simple categories so you can jump straight to the style you enjoy. From fast Aviator rounds
          to classic slot reels, card tables and colourful fishing games, here is an overview of every Y888 game online. If you are looking for a Y888 online game in Pakistan, these are the categories you will find. The exact catalogue inside
          the app can change over time. New to the app? <Link href="/download" className="text-pink underline underline-offset-2">Download the Y888 APK</Link> first, then follow our{" "}
          <Link href="/how-to-install" className="text-pink underline underline-offset-2">installation guide</Link>, and see the <Link href="/features" className="text-pink underline underline-offset-2">app features</Link> that make it easy to use. Already installed? <Link href="/login" className="text-pink underline underline-offset-2">Log in or register</Link> to start playing.
        </p>
      </section>

      <section aria-label="Game catalogue" className="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
        <GameFilter categories={gameCategories}>
          <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-3">
            {games.map((g) => (
              <GameCard key={g.slug} game={g} showDescription sizes="(min-width:1024px) 360px, (min-width:420px) 46vw, 92vw" />
            ))}
          </div>
        </GameFilter>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <CtaBanner
          title="Endless Fun with Y888"
          text="Get the Android app and explore every category. Remember to play within your limits."
          image="/images/treasure-chest-gold.webp"
          imageAlt="Treasure chest full of gold coins"
          imageW={800}
          imageH={616}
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
          "@type": "ItemList",
          name: "Y888 Game categories",
          itemListElement: games.map((g, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: g.title,
            url: absoluteUrl(`/games#${g.slug}`),
          })),
        }}
      />
      <RelatedPages current="/games" />
    </>
  );
}
