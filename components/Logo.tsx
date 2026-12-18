import Image from "next/image";
import Link from "next/link";

const RATIO = 509 / 240; // intrinsic aspect ratio of the trimmed brand logo

/**
 * Y888 brand logo (crown + neon swoosh). `height` is the rendered height in px.
 * Two versions are rendered and CSS shows the right one for the current theme:
 * the original white lettering on dark, a deep-purple lettering variant on light.
 */
export function Logo({ className = "", height = 44 }: { className?: string; height?: number }) {
  const width = Math.round(height * RATIO);
  return (
    <Link href="/" aria-label="Y888 Game home" className={`inline-flex shrink-0 items-center ${className}`}>
      <Image
        src="/brand/y888-logo-240.webp"
        alt="Y888"
        width={width}
        height={height}
        loading="eager"
        className="logo-on-dark"
        style={{ height, width: "auto" }}
      />
      <Image
        src="/brand/y888-logo-light-240.webp"
        alt=""
        aria-hidden
        width={width}
        height={height}
        loading="eager"
        className="logo-on-light"
        style={{ height, width: "auto" }}
      />
    </Link>
  );
}
