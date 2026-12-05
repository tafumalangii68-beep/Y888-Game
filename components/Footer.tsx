import Link from "next/link";
import { Mail, MapPin, ShieldAlert } from "lucide-react";
import { legalNav, mainNav, siteConfig } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-line/40 bg-bg-2">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo height={60} />
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-muted">
            An independent guide to the Y888 Game app for Android — games, features, download and installation help.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line/50 px-3 py-1 text-sm font-semibold text-pink">
            <ShieldAlert className="size-4" aria-hidden /> 18+ only · Play responsibly
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-base font-bold text-white">Quick Links</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[15px] text-muted">
            {mainNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-pink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Legal">
          <h2 className="text-base font-bold text-white">Legal</h2>
          <ul className="mt-4 space-y-2.5 text-[15px] text-muted">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-pink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-base font-bold text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-[15px] text-muted">
            {siteConfig.contact.email && (
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-pink" aria-hidden />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-pink">
                  {siteConfig.contact.email}
                </a>
              </li>
            )}
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-pink" aria-hidden /> {siteConfig.contact.location}
            </li>
            <li>
              <Link href="/contact" className="hover:text-pink">
                Send us a message →
              </Link>
            </li>
          </ul>
          {siteConfig.social.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {siteConfig.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="btn btn-dark !min-h-9 !px-3 !text-sm">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-white/5">
        <p className="mx-auto max-w-7xl px-4 py-5 text-center text-[13px] leading-relaxed text-muted/70 sm:px-6">
          © {year} {siteConfig.name}. Informational website only. Games may involve financial risk — participate only where it is legal for you and only if you are 18 or older.
        </p>
      </div>
    </footer>
  );
}
