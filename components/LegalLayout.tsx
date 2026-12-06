import Link from "next/link";
import type { ReactNode } from "react";
import { AlertTriangle, ClipboardCheck, HeartHandshake, ShieldCheck, ShieldHalf } from "lucide-react";
import { PageHeader } from "./PageHeader";
import { RelatedPages } from "./RelatedPages";

const related = [
  { href: "/terms-and-conditions", icon: ClipboardCheck, title: "Terms of Use", text: "Rules for using this website." },
  { href: "/privacy-policy", icon: ShieldHalf, title: "Privacy Policy", text: "How we handle your information." },
  { href: "/disclaimer", icon: AlertTriangle, title: "Disclaimer", text: "Y888 is for entertainment purposes only." },
  { href: "/responsible-gaming", icon: HeartHandshake, title: "Responsible Gaming", text: "Play responsibly — 18+ only." },
];

type Props = { title: string; subtitle: string; path: string; crumb: string; updated: string; children: ReactNode };

export function LegalLayout({ title, subtitle, path, crumb, updated, children }: Props) {
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} crumbs={[{ label: crumb, href: path }]} />
      <div className="mx-auto mt-10 grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_320px]">
        <article className="card prose-y888 p-6 sm:p-10">
          <p className="!text-sm !text-muted/70">Last updated: {updated}</p>
          {children}
        </article>
        <aside className="space-y-3 lg:sticky lg:top-24 lg:self-start" aria-label="Related policies">
          {related.map(({ href, icon: Icon, title: t, text }) => {
            const current = href === path;
            return (
              <Link
                key={href}
                href={href}
                aria-current={current ? "page" : undefined}
                className={`card card-hover flex items-start gap-4 p-4 ${current ? "!border-pink" : ""}`}
              >
                <Icon className="mt-0.5 size-8 shrink-0 text-pink" strokeWidth={1.6} aria-hidden />
                <span>
                  <span className="block font-bold text-white">{t}</span>
                  <span className="block text-sm text-muted">{text}</span>
                </span>
              </Link>
            );
          })}
          <div className="card flex items-center gap-4 p-5">
            <ShieldCheck className="size-12 shrink-0 text-pink" aria-hidden />
            <span>
              <span className="block text-lg font-bold">Play Responsibly</span>
              <span className="block text-sm text-muted">Enjoy Gaming Safely</span>
            </span>
          </div>
        </aside>
      </div>
      <RelatedPages current={path} />
    </>
  );
}
