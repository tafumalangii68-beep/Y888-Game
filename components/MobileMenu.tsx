"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { mainNav, siteConfig } from "@/lib/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid size-11 place-items-center rounded-lg border border-line/50 text-fg"
      >
        {open ? <X className="size-6" /> : <Menu className="size-6" />}
      </button>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-line/40 bg-bg/98 px-4 pb-8">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-fg/5">
              {mainNav.map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-[52px] items-center justify-between text-lg font-semibold ${
                        active ? "text-pink" : "text-fg"
                      }`}
                    >
                      {item.label}
                      {active && <span className="size-2 rounded-full bg-pink text-white shadow-[0_0_8px_#f000e8]" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <a href={siteConfig.loginUrl} target="_blank" rel="nofollow noopener noreferrer" onClick={close} className="btn btn-outline">
              Login
            </a>
            <a href={siteConfig.registerUrl} target="_blank" rel="nofollow noopener noreferrer" onClick={close} className="btn btn-primary">
              Register
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
