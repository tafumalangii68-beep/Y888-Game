import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { pages, relatedMap } from "@/lib/related";

/** "Explore more" image cards linking to related pages (internal linking). */
export function RelatedPages({ current, title = "Explore More on Y888" }: { current: string; title?: string }) {
  const items = (relatedMap[current] ?? []).map((href) => pages[href]).filter(Boolean);
  if (!items.length) return null;

  return (
    <section aria-label={title} className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
      <SectionHeading title={title} subtitle="Keep reading. These guides go well with this page." />
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {items.map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="card card-hover group flex h-full flex-col overflow-hidden">
              <span className="relative block aspect-[16/10] overflow-hidden bg-bg-2 art-box">
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  sizes="(min-width:1024px) 290px, 46vw"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                />
              </span>
              <span className="flex flex-1 flex-col p-4">
                <span className="font-bold text-fg sm:text-lg">{p.title}</span>
                <span className="mt-1 hidden flex-1 text-sm leading-relaxed text-muted sm:block">{p.description}</span>
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-pink">
                  Read more <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
