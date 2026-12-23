import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  icon: LucideIcon;
  title: string;
  description?: string;
  layout?: "vertical" | "horizontal";
  step?: number;
  className?: string;
  /** When set, the whole card links to this internal page. */
  href?: string;
};

function Wrapper({ href, className, children }: { href?: string; className: string; children: ReactNode }) {
  return href ? (
    <Link href={href} className={`group block ${className}`}>
      {children}
    </Link>
  ) : (
    <div className={className}>{children}</div>
  );
}

export function FeatureCard({ icon: Icon, title, description, layout = "vertical", step, className = "", href }: Props) {
  const titleCls = href ? "transition-colors group-hover:text-pink" : "";
  if (layout === "horizontal") {
    return (
      <Wrapper href={href} className={`card card-hover flex items-start gap-4 p-5 ${className}`}>
        <span className="icon-tile size-14 shrink-0">
          <Icon className="size-7" strokeWidth={1.8} aria-hidden />
        </span>
        <div>
          <h3 className={`text-lg font-bold text-fg ${titleCls}`}>{title}</h3>
          {description && <p className="mt-1 text-[15px] leading-relaxed text-muted">{description}</p>}
        </div>
      </Wrapper>
    );
  }
  return (
    <Wrapper href={href} className={`card card-hover flex flex-col items-center p-5 pt-6 text-center ${className}`}>
      {step !== undefined && (
        <span className="absolute -top-3.5 left-1/2 grid size-7 -translate-x-1/2 place-items-center rounded-full bg-pink text-sm font-extrabold text-white shadow-[0_0_10px_#f000e8]">
          {step}
        </span>
      )}
      <span className="icon-tile size-16">
        <Icon className="size-8" strokeWidth={1.8} aria-hidden />
      </span>
      <h3 className={`mt-4 text-[17px] leading-snug font-bold text-fg ${titleCls}`}>{title}</h3>
      {description && <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{description}</p>}
    </Wrapper>
  );
}
