import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, Share2 } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { RelatedPages } from "@/components/RelatedPages";

export const metadata = pageMetadata({
  title: "Contact Y888 Game Support",
  description: "Contact the Y888 Game website team with questions about the Y888 APK download, installation or this site. Find email support and contact details.",
  path: "/contact",
});

export default function ContactPage() {
  const { email, hours, location } = siteConfig.contact;
  const info = [
    {
      icon: Mail,
      label: "Email Us",
      value: email ? (
        <a href={`mailto:${email}`} className="hover:text-pink">
          {email}
        </a>
      ) : (
        "Support email coming soon"
      ),
    },
    { icon: Clock, label: "Support", value: hours ?? "Account issues: use the in-app support channel" },
  ];

  return (
    <>
      <PageHeader title="Contact Y888 Game Support" subtitle="We'd love to hear from you" pageType="ContactPage" crumbs={[{ label: "Contact", href: "/contact" }]} />

      <section className="mx-auto mt-10 grid max-w-5xl gap-5 px-4 sm:px-6 md:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          {info.map(({ icon: Icon, label, value }) => (
            <div key={label} className="card flex items-center gap-4 p-5">
              <span className="icon-tile size-14 shrink-0">
                <Icon className="size-7" aria-hidden />
              </span>
              <div>
                <h2 className="font-bold text-white">{label}</h2>
                <p className="text-[15px] break-all text-muted">{value}</p>
              </div>
            </div>
          ))}
          <div className="card flex items-center gap-3 py-2 pr-5 pl-2">
            <Image src="/images/location-pin.webp" alt="Neon pink map location pin" width={480} height={360} sizes="112px" className="h-auto w-24 shrink-0 sm:w-28" />
            <div>
              <h2 className="font-bold text-white">Our Location</h2>
              <p className="text-[15px] text-muted">{location}</p>
            </div>
          </div>
          {siteConfig.social.length > 0 && (
            <div className="card p-5">
              <h2 className="flex items-center gap-2 font-bold">
                <Share2 className="size-5 text-pink" aria-hidden /> Follow Us
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {siteConfig.social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="btn btn-outline !min-h-9 !px-3 !text-sm">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <ContactForm email={email} />
      </section>

      <section className="mx-auto mt-10 max-w-5xl px-4 sm:px-6">
        <div className="card relative flex flex-col items-center gap-4 overflow-hidden p-6 sm:flex-row sm:justify-around">
          <Image src="/images/support-headset-neon.webp" alt="Glowing Y888 support headset" width={640} height={516} sizes="240px" className="h-auto w-52 sm:w-60" />
          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Our team is here
              <br />
              to help you!
            </h2>
            <p className="mt-2 max-w-sm text-muted">
              We answer questions about this website, the download and installation. For account or payment issues, contact the app&apos;s official
              support. Many answers are already in our <Link href="/faqs" className="text-pink underline underline-offset-2">FAQs</Link> and <Link href="/how-to-install" className="text-pink underline underline-offset-2">installation guide</Link>.
            </p>
          </div>
        </div>
      </section>
      <RelatedPages current="/contact" />
    </>
  );
}
