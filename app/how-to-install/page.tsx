import { ArrowRight, CheckCircle2, Download, FileText, Gamepad2, Settings, ShieldCheck, Smartphone, Wand2 } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { FeatureCard } from "@/components/FeatureCard";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How to Install Y888 Game APK on Android – Step by Step",
  description:
    "Illustrated step-by-step guide to install the Y888 Game APK on Android: enable unknown sources, download the APK, open the file, tap install and start playing.",
  path: "/how-to-install",
});

const steps = [
  { icon: Settings, title: "Go to Settings on your device", detail: "Open Settings → Apps (or Security) → Special app access." },
  { icon: ShieldCheck, title: "Enable Unknown Sources", detail: "Choose your browser and turn on “Allow from this source”." },
  { icon: Download, title: "Download the Y888 APK", detail: "Tap Download APK on our Download page and wait for it to finish." },
  { icon: FileText, title: "Open the File", detail: "Open the APK from your notifications or the Downloads folder." },
  { icon: Wand2, title: "Tap Install", detail: "Confirm the installation and wait a few seconds." },
  { icon: Gamepad2, title: "Start Playing!", detail: "Open Y888, log in or register, and set your limits." },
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
      <PageHeader title="How to Install Y888" subtitle="Follow these simple steps" crumbs={[{ label: "How to Install", href: "/how-to-install" }]} />

      <section aria-label="Installation steps" className="mx-auto mt-12 max-w-4xl px-4 sm:px-6">
        <ol className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title}>
              <FeatureCard icon={s.icon} title={s.title} description={s.detail} step={i + 1} className="h-full" />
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
            <p className="mt-1 text-muted">Remember: Y888 is for players aged 18+. Play for fun and within your limits.</p>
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
    </>
  );
}
