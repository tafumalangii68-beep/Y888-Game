import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Hash, KeyRound, LifeBuoy, Lock, LogIn, ShieldCheck, Smartphone, UserPlus, Zap } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { RelatedPages } from "@/components/RelatedPages";
import { SectionHeading } from "@/components/SectionHeading";
import type { Faq } from "@/lib/faqs";
import { screenshots } from "@/lib/screenshots";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Y888 Login & Register – Account Guide",
  description:
    "Y888 login and Y888 register guide: sign in with a +92 phone number or email, use code login, complete Y888 Game registration and reset a password.",
  path: "/login",
});

const steps = [
  { title: "Open the Y888 app", detail: "Not installed yet? Get it from our Download page first." },
  { title: "Tap the Login tab", detail: "It sits next to Register at the top of the sign-in screen." },
  { title: "Enter your phone or email", detail: "Use a +92 phone number or the email you registered with." },
  { title: "Enter password or code", detail: "Pick Password login, or Code login to get a one-time code." },
  { title: "Tap Login", detail: "You're in. Set your time and budget limits before you play." },
];

const options = [
  {
    icon: Lock,
    title: "Password login",
    text: "The standard way in. Enter your phone number or email and the password you chose at registration.",
  },
  {
    icon: Hash,
    title: "Code login",
    text: "Forgot your password or prefer not to type it? Choose Code login and enter the one-time code sent to you.",
  },
  {
    icon: Zap,
    title: "Quick login",
    text: "The login screen also offers quick sign-in buttons, such as Google, Facebook and Telegram, if you linked one.",
  },
  {
    icon: KeyRound,
    title: "Remember password",
    text: "Handy on your own phone. Untick it on any device that other people use.",
  },
];

const trouble = [
  { q: "Forgot your password?", a: "Tap Forgot Password on the login screen and follow the steps, or use Code login to get in with a one-time code." },
  { q: "Code not arriving?", a: "Check that the number is correct and starts with +92, wait a minute, then request a new code. Make sure you have signal." },
  { q: "“Account not found”?", a: "You may have registered with a different number or email. Try the other one, or create a new account with Register." },
  { q: "Still locked out?", a: "Tap Customer Service on the login screen. Only the app's official support can see or unlock your account." },
];

const loginFaqs: Faq[] = [
  {
    q: "Can I log in to Y888 on this website?",
    a: "No. This is an independent guide, so we never ask for your password. The Login button takes you to the official Y888 link, and accounts are managed inside the app.",
  },
  {
    q: "What do I need to log in to Y888?",
    a: "The phone number (+92) or email address you registered with, plus your password. You can also use Code login to sign in with a one-time code.",
  },
  {
    q: "I don't have an account yet. What should I do?",
    a: "Tap Register instead of Login. You can sign up with a phone number or email and set a password. You must be 18 or older. See our [installation guide](/how-to-install) if the app isn't on your phone yet.",
  },
  {
    q: "Is it safe to save my password in the app?",
    a: "Only on a phone that nobody else uses. Never share your password or one-time codes with anyone, even someone who says they're from support. Read our [FAQs](/faqs) for more safety tips.",
  },
];

export default function LoginPage() {
  const shot = screenshots.login;

  return (
    <>
      <PageHeader
        title="Y888 Game Login"
        subtitle="How to sign in to your Y888 account quickly and safely"
        crumbs={[{ label: "Login", href: "/login" }]}
      />

      {/* -------- Login CTA + real screenshot -------- */}
      <section className="mx-auto mt-10 grid max-w-5xl items-center gap-8 px-4 sm:px-6 md:grid-cols-[0.8fr_1fr]">
        <figure className="mx-auto w-full max-w-[300px]">
          <div className="rounded-[1.75rem] border-2 border-line/50 bg-black p-1.5 shadow-[0_10px_30px_-12px_rgb(240_0_232/.6)]">
            <div className="relative aspect-[2/3] overflow-hidden rounded-[1.4rem]">
              <Image src={shot.src} alt={shot.alt} fill preload sizes="300px" className="object-cover object-top" />
            </div>
          </div>
          <figcaption className="mt-2 text-center text-sm text-muted">The real Y888 login screen</figcaption>
        </figure>

        <div className="card p-6 text-center sm:p-8 md:text-left">
          <span className="icon-tile mx-auto size-14 md:mx-0">
            <LogIn className="size-7" aria-hidden />
          </span>
          <h2 className="mt-4 text-2xl font-extrabold sm:text-[28px]">
            Log in to <span className="text-pink text-glow">Y888</span>
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Tap the button below to open the official Y888 login. Sign in with your +92 phone number or email and your password. New
            players can create an account with Y888 Register: Y888 Game registration takes about a minute.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <ButtonLink href={siteConfig.loginUrl} className="px-7">
              <LogIn className="size-4" aria-hidden /> Login Now
            </ButtonLink>
            <ButtonLink href={siteConfig.registerUrl} variant="outline" className="px-7">
              <UserPlus className="size-4" aria-hidden /> Register
            </ButtonLink>
          </div>
          <p className="mt-5 flex items-start justify-center gap-2 text-sm text-muted/90 md:justify-start">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-pink" aria-hidden />
            We never ask for your password on this website. Only enter it in the official Y888 app.
          </p>
        </div>
      </section>

      {/* -------- Steps -------- */}
      <section aria-labelledby="login-steps" className="mx-auto mt-16 max-w-5xl px-4 sm:px-6">
        <h2 id="login-steps" className="text-center text-[26px] font-extrabold tracking-tight sm:text-[32px]">
          How to Log In to <span className="text-pink text-glow">Y888</span> Game
        </h2>
        <ol className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.title} className="card relative flex flex-col items-center px-3 pt-8 pb-5 text-center">
              <span className="absolute -top-3.5 grid size-7 place-items-center rounded-full bg-pink text-white text-sm font-extrabold shadow-[0_0_10px_#f000e8]">
                {i + 1}
              </span>
              <h3 className="text-[16px] leading-snug font-bold text-fg">{s.title}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
                {i === 0 ? (
                  <>
                    Not installed yet? Get it from our{" "}
                    <Link href="/download" className="text-pink underline underline-offset-2">
                      Download page
                    </Link>{" "}
                    first.
                  </>
                ) : (
                  s.detail
                )}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* -------- Login options -------- */}
      <section aria-label="Y888 login options" className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <SectionHeading title="Y888 Login Options" subtitle="The sign-in screen gives you a few ways in. Here's what each one does." />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {options.map(({ icon: Icon, title, text }) => (
            <article key={title} className="card p-5">
              <span className="icon-tile size-12">
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-3 text-lg font-bold text-fg">{title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* -------- Trouble + safety -------- */}
      <section className="mx-auto mt-16 grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2">
        <article className="card p-6 sm:p-8">
          <h2 className="flex items-center gap-2 text-2xl font-extrabold">
            <LifeBuoy className="size-6 text-pink" aria-hidden /> Can&apos;t Log In?
          </h2>
          <dl className="mt-4 space-y-4">
            {trouble.map((t) => (
              <div key={t.q}>
                <dt className="font-bold text-fg">{t.q}</dt>
                <dd className="mt-1 leading-relaxed text-muted">{t.a}</dd>
              </div>
            ))}
          </dl>
        </article>
        <article className="card p-6 sm:p-8">
          <h2 className="flex items-center gap-2 text-2xl font-extrabold">
            <ShieldCheck className="size-6 text-pink" aria-hidden /> Keep Your Account Safe
          </h2>
          <ul className="mt-4 space-y-3 text-muted">
            <li className="flex gap-2.5">
              <Smartphone className="mt-0.5 size-5 shrink-0 text-pink" aria-hidden /> Only log in through the official app or the button on this
              page, never through links sent in chats.
            </li>
            <li className="flex gap-2.5">
              <KeyRound className="mt-0.5 size-5 shrink-0 text-pink" aria-hidden /> Use a password you don&apos;t use anywhere else.
            </li>
            <li className="flex gap-2.5">
              <Lock className="mt-0.5 size-5 shrink-0 text-pink" aria-hidden /> Never share your password or one-time codes with anyone.
            </li>
            <li className="flex gap-2.5">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-pink" aria-hidden /> Log out on shared devices and untick &quot;Remember account
              password&quot;.
            </li>
          </ul>
          <p className="mt-5 text-sm text-muted/90">
            Y888 is for adults aged 18+. Read our{" "}
            <Link href="/responsible-gaming" className="text-pink underline underline-offset-2">
              responsible gaming
            </Link>{" "}
            tips before you play.
          </p>
        </article>
      </section>

      {/* -------- Login FAQs -------- */}
      <section aria-label="Y888 login FAQs" className="mx-auto mt-16 max-w-3xl px-4 sm:px-6">
        <SectionHeading title="Y888 Login FAQs" />
        <div className="mt-8">
          <FaqAccordion items={loginFaqs} />
        </div>
        <p className="mt-6 text-center text-muted">
          Logged in? Browse the <Link href="/games" className="text-pink underline underline-offset-2">Y888 games</Link>, see the <Link href="/features" className="text-pink underline underline-offset-2">app features</Link> or check the{" "}
          <Link href="/download" className="text-pink underline underline-offset-2">latest Y888 APK version</Link>.
        </p>
        <p className="mt-6 text-center">
          <ButtonLink href={siteConfig.loginUrl} className="px-8">
            Go to Y888 Login <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </p>
      </section>

      <RelatedPages current="/login" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to log in to Y888 Game",
          step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.detail })),
        }}
      />
    </>
  );
}
