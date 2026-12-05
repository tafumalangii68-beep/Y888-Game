import Image from "next/image";
import type { Screenshot } from "@/lib/screenshots";

type Props = {
  items: Screenshot[];
  /** Tailwind grid-column classes used from the `sm` breakpoint up. */
  gridClass?: string;
  sizes?: string;
};

/**
 * Real app screenshots in phone-style frames.
 * Mobile: a swipeable row (CSS scroll-snap, no JavaScript). Larger screens: a grid.
 */
export function ScreenshotGallery({ items, gridClass = "sm:grid-cols-3", sizes = "(min-width:1024px) 240px, (min-width:640px) 30vw, 62vw" }: Props) {
  return (
    <div
      className={`-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 [scrollbar-width:thin] sm:mx-0 sm:grid sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 ${gridClass}`}
      data-scroll-row
    >
      {items.map((s) => (
        <figure key={s.src} className="w-[64%] shrink-0 snap-center min-[430px]:w-[46%] sm:w-auto">
          <div className="rounded-[1.75rem] border-2 border-line/50 bg-black p-1.5 shadow-[0_10px_30px_-12px_rgb(240_0_232/.6)]">
            <div className="relative aspect-[2/3] overflow-hidden rounded-[1.4rem]">
              <Image src={s.src} alt={s.alt} fill sizes={sizes} className="object-cover object-top" />
            </div>
          </div>
          <figcaption className="mt-3 px-1">
            <span className="block font-bold text-white">{s.title}</span>
            <span className="mt-1 block text-[14px] leading-relaxed text-muted">{s.caption}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
