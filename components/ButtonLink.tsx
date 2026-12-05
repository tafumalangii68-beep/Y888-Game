import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "dark";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
};

export function ButtonLink({ href, children, variant = "primary", className = "", external }: Props) {
  const cls = `btn btn-${variant} ${className}`;
  if (external || /^https?:\/\//.test(href)) {
    return (
      <a href={href} className={cls} target="_blank" rel="nofollow noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
