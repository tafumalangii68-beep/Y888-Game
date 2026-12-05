"use client";

import { useState, type ReactNode } from "react";

/**
 * Category filter. Cards stay server-rendered (passed as children); this
 * component only toggles a data attribute, and CSS hides non-matching cards.
 */
export function GameFilter({ categories, children }: { categories: string[]; children: ReactNode }) {
  const [active, setActive] = useState("All");
  const css = categories
    .filter((c) => c !== "All")
    .map((c) => `[data-active="${c}"] [data-category]:not([data-category="${c}"]){display:none}`)
    .join("");

  return (
    <div>
      <style>{css}</style>
      <div role="group" aria-label="Filter games by category" className="flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={`min-h-10 rounded-full border px-4 text-sm font-semibold transition-colors ${
              active === c ? "border-pink bg-pink text-white shadow-[0_0_14px_rgb(240_0_232/.55)]" : "border-line/40 bg-card text-muted hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div data-active={active} className="mt-8">
        {children}
      </div>
    </div>
  );
}
