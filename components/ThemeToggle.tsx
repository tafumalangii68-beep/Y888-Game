"use client";

import { Moon, Sun } from "lucide-react";

export const THEME_COLORS = { dark: "#080609", light: "#fdf6fd" } as const;

/**
 * Switches between the dark (default) and light theme. The current theme lives
 * in <html data-theme>, set before paint by the script in app/layout.tsx, so
 * both icons are rendered and CSS shows the right one (no hydration mismatch).
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[next]);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between dark and light theme"
      title="Switch theme"
      className={`grid size-11 shrink-0 place-items-center rounded-lg border border-line/50 text-fg transition-colors hover:border-line hover:text-pink ${className}`}
    >
      <Sun className="theme-icon-sun size-5" aria-hidden />
      <Moon className="theme-icon-moon size-5" aria-hidden />
    </button>
  );
}
