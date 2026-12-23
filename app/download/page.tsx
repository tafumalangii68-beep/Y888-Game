import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Calendar,
  Download,
  FileArchive,
  HardDrive,
  PackageOpen,
  Play,
  ShieldCheck,
  Smartphone,
  Tag,
  ToggleRight,
} from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { DownloadButton } from "@/components/DownloadButton";
import { JsonLd } from "@/components/JsonLd";
import { RelatedPages } from "@/components/RelatedPages";
import { PageHeader } from "@/components/PageHeader";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { allScreenshots } from "@/lib/screenshots";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Y888 APK Download – Latest Version for Android",
  description:
    "Y888 APK download for Android: Y888 app download, latest version V 5.1, real screenshots, install steps and safety tips for Y888 Game Pakistan.",
  path: "/download",
});

const { apk } = siteConfig;
const pending = "Shown when verified";

const details = [
  { icon: Smartphone, label: "Platform", value: "Android" },
  { icon: FileArchive, label: "File Type", value: "APK" },
  { icon: Tag, label: "Version", value: apk.version ? `V ${apk.version}` : pending },
  { icon: HardDrive, label: "Size", value: apk.size ?? pending },
  { icon: BadgeCheck, label: "Requires", value: apk.requires ?? (apk.minAndroid ? `Android ${apk.minAndroid}+` : pending) },
  { icon: Calendar, label: "Updated", value: apk.updated ?? pending },
];

const steps = [
  { icon: ToggleRight, label: "Enable Unknown Sources" },
  { icon: Download, label: "Download the APK" },
  { icon: PackageOpen, label: "Install the App" },
  { icon: Smartphone, label: "Open Y888" },
  { icon: Play, label: "Enjoy the Games!" },
];

export default function DownloadPage() {
  return (
    <>
      <PageHeader
        title="Download Y888 APK"
        subtitle="Get the latest version of Y888 Game for Android"
        crumbs={[{ label: "Download", href: "/download" }]}
      />

      <section className="mx-auto mt-10 max-w-5xl px-4 sm:px-6">
        <div className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr]">
          <Image
            src="/images/download-phone-app.webp"
            alt="Smartphone showing the Y888 Game app next to a pink download icon"
            width={900}
            height={900}
            preload
            sizes="(min-width:768px) 460px, 86vw"
            className="art mx-auto h-auto w-full max-w-[460px]"
          />
          <div className="card divide-y divide-line/15 p-2">
            <h2 className="px-4 pt-3 pb-3 text-lg font-bold">APK Details</h2>
            <dl>
              {details.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4 px-4 py-3">
                  <Icon className="size-6 shrink-0 text-pink" aria-hidden />
                  <dt className="w-24 shrink-0 font-semibold text-fg">{label}</dt>
                  <dd className={value === pending ? "text-sm text-muted/70 italic" : "text-muted"}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <DownloadButton className="!min-h-12 !px-10 !text-base" />
        </div>
      </section>

      <section aria-labelledby="instructions" className="mx-auto mt-14 max-w-5xl px-4 sm:px-6">
        <h2 id="instructions" className="text-center text-2xl font-extrabold">
          Download Instructions
        </h2>
        <ol className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-5">
          {steps.map(({ icon: Icon, label }, i) => (
            <li key={label} className="card relative flex flex-col items-center px-3 pt-7 pb-4 text-center">
              <span className="absolute -top-3.5 grid size-7 place-items-center rounded-full bg-pink text-white text-sm font-extrabold shadow-[0_0_10px_#f000e8]">
                {i + 1}
              </span>
              <Icon className="size-8 text-pink" aria-hidden />
              <span className="mt-2 text-[15px] leading-tight font-semibold">{label}</span>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-6 flex max-w-xl items-center justify-center gap-2 rounded-full border border-yellow-400/40 bg-yellow-400/5 px-4 py-2.5 text-center text-sm text-fg">
          <AlertTriangle className="size-5 shrink-0 text-yellow-400" aria-hidden />
          Note: Only download from trusted sources.
        </p>
      </section>

      <section id="screenshots" aria-labelledby="screenshots-heading" className="mx-auto mt-14 max-w-6xl scroll-mt-24 px-4 sm:px-6">
        <div className="text-center">
          <h2 id="screenshots-heading" className="text-2xl font-extrabold sm:text-[28px]">
            <span className="text-pink text-glow">Y888</span> App Screenshots
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-muted">
            Here&apos;s what the app actually looks like once it&apos;s installed. Swipe through on your phone to see each screen.
          </p>
        </div>
        <div className="mt-8">
          <ScreenshotGallery items={allScreenshots} gridClass="sm:grid-cols-3 lg:grid-cols-5" sizes="(min-width:1024px) 210px, (min-width:640px) 30vw, 62vw" />
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-muted/80">
          Screenshots are taken from the Y888 app. Games, offers and amounts shown inside the app are set by the operator and change often, so
          always check the current terms in the app before taking part.
        </p>
      </section>

      <div className="mx-auto mt-14 grid max-w-5xl gap-6 px-4 sm:px-6 md:grid-cols-2">
        <article className="card p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold">
            About the <span className="text-pink">Y888</span> APK
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            The Y888 Game app for Android is distributed as an APK file — the standard Android installation package. Because it is installed
            outside the Play Store, you need to allow installation from the source you downloaded it from. The Download APK button on this
            page takes you to the official Y888 app link.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            Whether you searched for Y888 APK, Y888 app download or the Y888 latest version, this is the same file: V {apk.version}, about{" "}
            {apk.size}, updated {apk.updated}. Spellings like y8888 apk or y88 apk usually point to this app too.
          </p>
        </article>
        <article className="card p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold">Android Compatibility</h2>
          <ul className="mt-3 space-y-2 text-muted">
            <li>• Works on Android phones and tablets</li>
            <li>• Minimum Android version: {apk.minAndroid ? `Android ${apk.minAndroid}` : "will be listed once verified"}</li>
            <li>• Keep enough free storage for the app and its updates</li>
            <li>• A stable internet connection is required to play</li>
            <li>• No official iOS version is offered here</li>
          </ul>
        </article>
        <article className="card p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold">Installation Guide</h2>
          <p className="mt-3 leading-relaxed text-muted">
            After downloading, open the file from your notifications or Downloads folder, allow the install permission when Android asks, and tap
            Install. Need pictures? Follow our illustrated step-by-step guide. Once it&apos;s installed, our{" "}
            <Link href="/login" className="text-pink underline underline-offset-2">Y888 login and register guide</Link> shows how to sign in, and you can browse the{" "}
            <Link href="/games" className="text-pink underline underline-offset-2">Y888 games</Link> and <Link href="/features" className="text-pink underline underline-offset-2">app features</Link> before you start.
          </p>
          <ButtonLink href="/how-to-install" variant="outline" className="mt-5">
            How to Install <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </article>
        <article className="card p-6 sm:p-8">
          <h2 className="flex items-center gap-2 text-2xl font-extrabold">
            <ShieldCheck className="size-6 text-pink" aria-hidden /> Security Information
          </h2>
          <ul className="mt-3 space-y-2 text-muted">
            <li>• Download only from the button on this page</li>
            <li>• Keep Google Play Protect switched on</li>
            <li>• Review the permissions the app requests</li>
            <li>• Turn off &quot;Install unknown apps&quot; again afterwards</li>
            <li>• Never share passwords or OTP codes with anyone</li>
          </ul>
        </article>
      </div>

      <section className="mx-auto mt-14 max-w-5xl px-4 sm:px-6">
        <div className="card relative overflow-hidden p-8 text-center sm:p-10">
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at top, rgb(240 0 232 / .22), transparent 65%)" }} aria-hidden />
          <Image
            src="/images/crown-gold.webp"
            alt="Golden crown with a pink diamond"
            width={600}
            height={437}
            sizes="220px"
            className="art relative mx-auto -mt-2 h-auto w-44 sm:w-52"
          />
          <h2 className="relative mt-1 text-3xl font-extrabold">
            Ready to Play <span className="text-pink text-glow">Y888</span>?
          </h2>
          <p className="relative mx-auto mt-3 max-w-lg text-muted">
            Get the official APK, install it safely and read our <Link href="/responsible-gaming" className="text-pink underline">responsible gaming</Link> tips first.
          </p>
          <div className="relative mt-6 flex justify-center">
            <DownloadButton className="!min-h-12 !px-10" />
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Y888 Game",
          operatingSystem: "Android",
          applicationCategory: "GameApplication",
          url: absoluteUrl("/download"),
          screenshot: allScreenshots.map((s) => absoluteUrl(s.src)),
          ...(apk.version ? { softwareVersion: apk.version } : {}),
          ...(apk.size ? { fileSize: apk.size } : {}),
          ...(apk.updatedIso ? { dateModified: apk.updatedIso } : {}),
          ...(apk.downloadUrl ? { downloadUrl: apk.downloadUrl } : {}),
        }}
      />
      <RelatedPages current="/download" />
    </>
  );
}
