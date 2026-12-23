import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Smartphone } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { pageMetadata } from "@/lib/seo";
import { RelatedPages } from "@/components/RelatedPages";

export const metadata = pageMetadata({
  title: "How to Install Y888 Game APK on Android",
  description:
    "Illustrated step-by-step guide to install the Y888 Game APK on Android: enable unknown sources, download the APK, open the file, tap install and start playing.",
  path: "/how-to-install",
});

const steps = [
  { title: "Go to Settings on your device", detail: "Open Settings → Apps (or Security) → Special app access." },
  { title: "Enable Unknown Sources", detail: "Choose your browser and turn on “Allow from this source”." },
  { title: "Download the Y888 APK", detail: "Tap Download APK on our Download page and wait for it to finish." },
  { title: "Open the File", detail: "Open the APK from your notifications or the Downloads folder." },
  { title: "Tap Install", detail: "Confirm the installation and wait a few seconds." },
  { title: "Start Playing!", detail: "Open Y888, log in or register, and set your limits." },
];

const tips = [
  "“App not installed” — free up storage, delete any older Y888 version, then try again.",
  "“Parse error” — the download may be incomplete. Delete the file and download it again.",
  "Blocked by Play Protect — make sure the file came from our verified Download page before continuing.",
  "After installing, switch “Allow from this source” off again for your browser.",
];

export default function HowToInstallPage() {
  return (
    <>
      <PageHeader title="How to Install Y888 Game APK" subtitle="Follow these simple steps" crumbs={[{ label: "How to Install", href: "/how-to-install" }]} />

      <section aria-label="Installation steps" className="mx-auto mt-12 max-w-4xl px-4 sm:px-6">
        <ol className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="card card-hover relative flex flex-col items-center px-3 pt-5 pb-5 text-center sm:px-4">
              <span className="absolute -top-3.5 left-1/2 z-10 grid size-7 -translate-x-1/2 place-items-center rounded-full bg-pink text-sm font-extrabold text-white shadow-[0_0_10px_#f000e8]">
                {i + 1}
              </span>
              <Image
                src={`/install/step-${i + 1}.webp`}
                alt={`Step ${i + 1}: ${s.title}`}
                width={420}
                height={420}
                sizes="(min-width:640px) 220px, 42vw"
                className="art art-sm h-auto w-full max-w-[200px]"
              />
              <h3 className="mt-2 text-[17px] leading-snug font-bold text-fg">{s.title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{s.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto mt-12 max-w-4xl px-4 sm:px-6">
        <div className="card flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:p-8 sm:text-left">
          <span className="grid size-16 shrink-0 place-items-center rounded-full border-2 border-green-400 text-green-400 shadow-[0_0_18px_rgb(74_222_128/.35)]">
            <CheckCircle2 className="size-9" aria-hidden />
          </span>
          <div className="flex-1">
            <p className="text-xl font-bold">That&apos;s it! Enjoy Y888 Game on your Android device.</p>
            <p className="mt-1 text-muted">Remember: Y888 is for players aged 18+. Play for fun and within your limits. Next step: <Link href="/login" className="text-pink underline underline-offset-2">log in or register</Link> and explore the <Link href="/games" className="text-pink underline underline-offset-2">Y888 games</Link>. Stuck? Read the <Link href="/faqs" className="text-pink underline underline-offset-2">FAQs</Link> or <Link href="/contact" className="text-pink underline underline-offset-2">contact us</Link>.</p>
          </div>
          <ButtonLink href="/download">
            Go to Download <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-4xl px-4 sm:px-6">
        <SectionHeading title="Troubleshooting Tips" subtitle="Common installation problems and how to fix them." />
        <ul className="mt-8 space-y-3">
          {tips.map((t) => (
            <li key={t} className="card flex items-start gap-3 p-4 text-muted">
              <Smartphone className="mt-0.5 size-5 shrink-0 text-pink" aria-hidden />
              {t}
            </li>
          ))}
        </ul>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to install the Y888 Game APK on Android",
          step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.detail })),
        }}
      />
      <RelatedPages current="/how-to-install" />
    </>
  );
}
