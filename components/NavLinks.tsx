"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { headerNav } from "@/lib/site";

export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-1 xl:gap-2">
      {headerNav.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`relative block px-2.5 py-5 text-[14px] font-medium transition-colors xl:px-3 ${
                active ? "text-pink" : "text-fg/85 hover:text-fg"
              }`}
            >
              {item.label}
              {active && (
                <span className="absolute inset-x-2.5 bottom-3 h-[2px] rounded-full bg-pink text-white shadow-[0_0_8px_#f000e8]" />
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
