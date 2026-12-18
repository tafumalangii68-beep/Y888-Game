import Image from "next/image";
import Link from "next/link";

const RATIO = 509 / 240; // intrinsic aspect ratio of the trimmed brand logo

/** Y888 brand logo (crown + neon swoosh). `height` is the rendered height in px. */
export function Logo({ className = "", height = 44 }: { className?: string; height?: number }) {
  return (
    <Link href="/" aria-label="Y888 Game home" className={`inline-flex shrink-0 items-center ${className}`}>
      <Image
        src="/brand/y888-logo-240.webp"
        alt="Y888"
        width={Math.round(height * RATIO)}
        height={height}
        loading="eager"
        className="logo-img"
        style={{ height, width: "auto" }}
      />
    </Link>
  );
}
