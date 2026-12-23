import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Ban,
  Cherry,
  CircleCheck,
  Dices,
  Fish,
  Gamepad2,
  KeyRound,
  Plane,
  ShieldCheck,
  Spade,
  Timer,
  UserPlus,
  Wallet,
  Lightbulb,
} from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { SectionHeading } from "@/components/SectionHeading";
import { screenshots } from "@/lib/screenshots";

/* ------------------------------------------------------------------ */
/* Real app screenshots                                                */
/* ------------------------------------------------------------------ */

export function AppScreenshotsSection() {
  return (
    <section aria-labelledby="in-action-heading" className="mx-auto mt-16 max-w-5xl px-4 sm:px-6">
      <div className="text-center">
        <h2 id="in-action-heading" className="text-[26px] leading-tight font-extrabold tracking-tight sm:text-[32px]">
          See <span className="text-pink text-glow">Y888</span> Game in Action
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-muted">
          These are real screenshots from the Y888 app, so you know exactly what you&apos;re getting before you download anything.
        </p>
      </div>
      <div className="mt-8">
        <ScreenshotGallery items={[screenshots.home, screenshots.lobby, screenshots.promotions]} />
      </div>
      <p className="mt-6 text-center">
        <Link href="/download#screenshots" className="font-semibold text-pink hover:underline">
          See all app screenshots →
        </Link>
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* What you can play                                                   */
/* ------------------------------------------------------------------ */

const categories = [
  {
    icon: Plane,
    slug: "aviator",
    title: "Aviator",
    text: "This is the one most people try first. A small plane takes off, a multiplier climbs, and the round ends the moment the plane flies away. Rounds last a few seconds, which is exactly why it's worth setting a limit before you start.",
  },
  {
    icon: Cherry,
    slug: "slots",
    title: "Slots",
    text: "If you like bright lights and simple rules, you'll spend time here. There are classic three-reel machines and newer themed ones with bonus rounds. Every spin is random, so don't read too much into a \"hot\" or \"cold\" streak.",
  },
  {
    icon: Spade,
    slug: "cards",
    title: "Cards",
    text: "The card tables are clean and the cards are big enough to read on a small screen, which matters more than you'd think. If you've played card games on your phone before, the controls will feel familiar within a minute.",
  },
  {
    icon: Fish,
    slug: "fishing",
    title: "Fishing",
    text: "Fishing games are pure arcade fun. You aim, shoot and watch colourful sea creatures swim across the screen. They're more about timing and quick reactions than reading rules.",
  },
  {
    icon: Gamepad2,
    slug: "mini-games",
    title: "Mini Games",
    text: "Got five minutes while you wait for a ride? The mini games are short, light and easy to pick up. No long tutorials, no complicated menus.",
  },
  {
    icon: Dices,
    slug: "more-games",
    title: "Dice, Arcade & More",
    text: "Dice games, arcade titles and a few other extras round out the collection. The exact list changes from time to time as the operator adds or removes games.",
  },
];

export function GameCategoriesSection() {
  return (
    <section aria-label="Y888 game categories" className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
      <SectionHeading title="What You Can Play on Y888 Game" subtitle="A quick look at each game category inside the app." />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map(({ icon: Icon, slug, title, text }) => (
          <article key={slug} className="card card-hover flex flex-col p-6">
            <div className="flex items-center gap-3">
              <span className="icon-tile size-12 shrink-0">
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className="text-xl font-bold">{title}</h3>
            </div>
            <p className="mt-3 flex-1 leading-relaxed text-muted">{text}</p>
            <Link href={`/games#${slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pink hover:underline">
              More about {title} <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Quick download guide                                                */
/* ------------------------------------------------------------------ */

const quickSteps = [
  {
    img: "/install/step-2.webp",
    title: "Allow installs from your browser",
    text: "Android blocks apps from outside the Play Store by default. When it asks, let your browser install apps. You can switch this off again afterwards.",
  },
  {
    img: "/install/step-3.webp",
    title: "Download the Y888 APK",
    text: "Use the button on our Download page. Skip random links shared in WhatsApp groups or comment sections, because you never know what's been changed inside them.",
  },
  {
    img: "/install/step-5.webp",
    title: "Install the app",
    text: "Open the file from your notifications or the Downloads folder and tap Install. It usually takes less than a minute.",
  },
  {
    img: "/install/step-6.webp",
    title: "Open Y888 and set your limits",
    text: "Log in or register inside the app. Before you play anything, decide how much time and money you're comfortable spending.",
  },
];

export function QuickInstallSection() {
  return (
    <section aria-labelledby="quick-install-heading" className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
      <div className="text-center">
        <h2 id="quick-install-heading" className="text-[26px] leading-tight font-extrabold tracking-tight sm:text-[32px]">
          How to Download <span className="text-pink text-glow">Y888</span> Game APK in 4 Easy Steps
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-muted">
          Our full guide has pictures and troubleshooting tips, but here&apos;s the short version for anyone in a hurry.
        </p>
      </div>
      <ol className="mt-10 grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {quickSteps.map((s, i) => (
          <li key={s.title} className="card relative flex flex-col items-center px-5 pt-6 pb-6 text-center">
            <span className="absolute -top-3.5 left-1/2 grid size-7 -translate-x-1/2 place-items-center rounded-full bg-pink text-white text-sm font-extrabold shadow-[0_0_10px_#f000e8]">
              {i + 1}
            </span>
            <Image src={s.img} alt="" width={420} height={420} sizes="160px" className="art art-sm h-auto w-32" />
            <h3 className="mt-3 text-lg leading-snug font-bold">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/download">
          Go to Download <ArrowRight className="size-4" aria-hidden />
        </ButtonLink>
        <ButtonLink href="/how-to-install" variant="dark">
          Full Installation Guide
        </ButtonLink>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Why people like it                                                  */
/* ------------------------------------------------------------------ */

const likes = [
  "Several game types in one app",
  "Phone-first design with big touch buttons",
  "A clean, uncluttered home screen",
  "Quick switching between games",
  "Updated from time to time by the operator",
  "Plays on Wi-Fi or mobile data",
];

export function WhyY888Section() {
  return (
    <section aria-labelledby="why-y888-heading" className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
      <div className="card grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <h2 id="why-y888-heading" className="text-[26px] leading-tight font-extrabold tracking-tight sm:text-[32px]">
            Why Do People Like <span className="text-pink text-glow">Y888</span> Game?
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Most people stick with a gaming app for pretty simple reasons. It&apos;s easy to find your way around, it doesn&apos;t slow your
            phone down, and you&apos;re not buried under menus and pop-ups every time you open it. Y888 gets most of that right.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            The home screen is tidy, the categories make sense, and jumping from a slot machine to a fishing game takes a tap or two. For an
            Android user in Pakistan who just wants a straightforward app with a decent mix of games, that kind of simplicity goes a long way.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            It isn&apos;t perfect. You have to install it as an APK rather than from the Play Store, and that means you need to be careful about
            where you download it. We cover that in detail below.
          </p>
        </div>
        <ul className="space-y-3">
          {likes.map((l) => (
            <li key={l} className="flex items-center gap-3 rounded-xl border border-line/20 bg-bg/40 px-4 py-3 font-medium">
              <CircleCheck className="size-5 shrink-0 text-pink" aria-hidden />
              {l}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Safety + login                                                      */
/* ------------------------------------------------------------------ */

export function SafetyLoginSection() {
  return (
    <section aria-label="Safety and account information" className="mx-auto mt-16 grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-2">
      <article className="card p-6 sm:p-8">
        <span className="icon-tile size-12">
          <ShieldCheck className="size-6" aria-hidden />
        </span>
        <h2 className="mt-4 text-2xl font-extrabold">
          Is <span className="text-pink">Y888</span> Game Safe to Use?
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          Honestly, that depends a lot on where you get it. A modified APK from some unknown website can carry malware, so the most important
          thing is downloading from a source you trust.
        </p>
        <p className="mt-3 leading-relaxed text-muted">
          After that, the usual habits apply. Keep Google Play Protect on, check which permissions the app asks for, use a password you
          don&apos;t use anywhere else, and never share an OTP code with anyone, even if they say they&apos;re from support.
        </p>
        <Link href="/download" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pink hover:underline">
          Read our download safety tips <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </article>

      <article className="card p-6 sm:p-8">
        <span className="icon-tile size-12">
          <UserPlus className="size-6" aria-hidden />
        </span>
        <h2 className="mt-4 text-2xl font-extrabold">
          <span className="text-pink">Y888</span> Game Login and Registration
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          Accounts are created inside the app, not on this website. Once Y888 is installed, tap Register and sign up with a Pakistani (+92)
          phone number or an email address, then choose a password. You&apos;ll need to tick the box confirming you&apos;re over 18. Already
          have an account? Tap Login and use the same phone number or email.
        </p>
        <div className="mt-5 grid max-w-sm grid-cols-2 gap-3">
          {[screenshots.register, screenshots.login].map((s) => (
            <figure key={s.src}>
              <div className="rounded-2xl border border-line/40 bg-black p-1">
                <div className="relative aspect-[2/3] overflow-hidden rounded-xl">
                  <Image src={s.src} alt={s.alt} fill sizes="180px" className="object-cover object-top" />
                </div>
              </div>
              <figcaption className="mt-1.5 text-center text-xs text-muted">{s.title} screen</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-3 leading-relaxed text-muted">
          If you get locked out or have a question about your balance, contact the app&apos;s official support. We&apos;re an information site,
          so we can&apos;t see or change anyone&apos;s account from here.
        </p>
        <p className="mt-4 flex items-center gap-2 text-sm text-muted/80">
          <KeyRound className="size-4 text-pink" aria-hidden /> Tip: write your login details somewhere safe, offline.
        </p>
      </article>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Tips before playing                                                 */
/* ------------------------------------------------------------------ */

const tips = [
  { icon: Lightbulb, text: "Treat it as entertainment, not a way to earn money. Some games may involve real money, and losing is part of how they work." },
  { icon: Wallet, text: "Pick a budget before you open the app, and stop when it's gone. Not \"just one more round\"." },
  { icon: Timer, text: "Set a timer on your phone. Rounds are quick and it's surprisingly easy to lose track of an hour." },
  { icon: Ban, text: "Don't chase losses. Trying to win it back is how small losses turn into big ones." },
  { icon: ShieldCheck, text: "Keep the app away from children. Y888 is for adults aged 18 and over only." },
];

export function TipsSection() {
  return (
    <section aria-label="Tips before playing Y888 Game" className="mx-auto mt-16 max-w-5xl px-4 sm:px-6">
      <SectionHeading title="A Few Honest Tips Before You Start" subtitle="Five minutes of planning now saves a lot of regret later." />
      <ul className="mt-8 space-y-3">
        {tips.map(({ icon: Icon, text }) => (
          <li key={text} className="card flex items-start gap-4 p-5">
            <Icon className="mt-0.5 size-6 shrink-0 text-pink" aria-hidden />
            <p className="leading-relaxed text-muted">{text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center">
        <Link href="/responsible-gaming" className="font-semibold text-pink hover:underline">
          Read our full responsible gaming guide →
        </Link>
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Final thoughts                                                      */
/* ------------------------------------------------------------------ */

export function FinalThoughtsSection() {
  return (
    <section aria-labelledby="final-heading" className="mx-auto mt-16 max-w-4xl px-4 text-center sm:px-6">
      <h2 id="final-heading" className="text-[26px] leading-tight font-extrabold tracking-tight sm:text-[32px]">
        Final Thoughts on <span className="text-pink text-glow">Y888</span> Game
      </h2>
      <p className="mt-4 leading-relaxed text-muted">
        Y888 Game is a simple, good-looking Android app with a solid mix of games, and it&apos;s easy to set up once you know the steps.
        Download it from a trusted link, take two minutes to set your limits, and it can be a fun way to pass the time.
      </p>
      <p className="mt-3 leading-relaxed text-muted">
        Still got questions? Have a look at our <Link href="/faqs" className="text-pink underline underline-offset-2">FAQ page</Link> or send us
        a message through the <Link href="/contact" className="text-pink underline underline-offset-2">contact page</Link>.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Popular Y888 searches (natural copy + internal links)               */
/* ------------------------------------------------------------------ */

const popularSearches = [
  { label: "Y888 APK Download", href: "/download" },
  { label: "Y888 App Download", href: "/download" },
  { label: "Y888 Latest Version", href: "/download" },
  { label: "Y888 Login", href: "/login" },
  { label: "Y888 Register", href: "/login" },
  { label: "Y888 Game Registration", href: "/login" },
  { label: "Y888 Game Online", href: "/games" },
  { label: "Y888 Online Game Pakistan", href: "/games" },
  { label: "How to Install Y888 APK", href: "/how-to-install" },
  { label: "Y888 Game FAQs", href: "/faqs" },
];

export function SearchTermsSection() {
  return (
    <section aria-labelledby="search-heading" className="mx-auto mt-16 max-w-5xl px-4 sm:px-6">
      <div className="card p-6 sm:p-10">
        <h2 id="search-heading" className="text-center text-[26px] leading-tight font-extrabold tracking-tight sm:text-[32px]">
          <span className="text-pink text-glow">Y888</span> Game Pakistan: APK, App, Login &amp; Register
        </h2>
        <p className="mt-5 leading-relaxed text-muted">
          Most people find us by searching for <strong className="text-fg">Y888 Game</strong>, <strong className="text-fg">Y888 APK</strong> or{" "}
          <strong className="text-fg">Y888 App</strong>. All three mean the same thing: the Y888 Android app. On this site you&apos;ll find the{" "}
          <Link href="/download" className="text-pink underline underline-offset-2">
            Y888 Game download
          </Link>{" "}
          with the latest version details, a picture-by-picture{" "}
          <Link href="/how-to-install" className="text-pink underline underline-offset-2">
            install guide
          </Link>{" "}
          and an overview of every{" "}
          <Link href="/games" className="text-pink underline underline-offset-2">
            Y888 game online
          </Link>
          , from Aviator and slots to fishing and card games.
        </p>
        <p className="mt-3 leading-relaxed text-muted">
          Already have the app? Our{" "}
          <Link href="/login" className="text-pink underline underline-offset-2">
            Y888 login
          </Link>{" "}
          guide covers signing in with a +92 phone number or email, code login and what to do if you forget your password. New players can
          use the same page for <strong className="text-fg">Y888 register</strong> and Y888 Game registration steps. Everything here is kept up
          to date for Y888 Game 2026.
        </p>
        <p className="mt-3 leading-relaxed text-muted">
          Typed it a little differently? Searches like <em>y8888 game</em>, <em>y88 apk</em>, <em>y 888 game</em> or <em>y 8888 app</em>{" "}
          usually refer to the same Y888 app, so you&apos;re in the right place.
        </p>

        <h3 className="mt-7 text-center text-sm font-bold tracking-wide text-fg uppercase">Popular Y888 searches</h3>
        <ul className="mt-3 flex flex-wrap justify-center gap-2">
          {popularSearches.map((s) => (
            <li key={s.label}>
              <Link
                href={s.href}
                className="inline-block rounded-full border border-line/40 bg-pink/5 px-3.5 py-1.5 text-[13px] font-semibold text-fg transition-colors hover:border-pink hover:text-pink"
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
