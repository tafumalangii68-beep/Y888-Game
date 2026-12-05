import { Plus } from "lucide-react";
import type { Faq } from "@/lib/faqs";
import { JsonLd } from "./JsonLd";

/** Zero-JS accordion built on native <details>/<summary>. */
export function FaqAccordion({ items, withSchema = true }: { items: Faq[]; withSchema?: boolean }) {
  return (
    <div className="space-y-3">
      {items.map((f, i) => (
        <details key={f.q} className="faq card group overflow-hidden" open={i === 0}>
          <summary className="flex min-h-[52px] items-center justify-between gap-4 px-5 py-3.5 text-[16px] font-semibold text-white hover:text-pink">
            <h3>{f.q}</h3>
            <Plus className="faq-icon size-5 shrink-0 text-pink transition-transform duration-200" aria-hidden />
          </summary>
          <p className="border-t border-line/15 px-5 py-4 text-[15px] leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
      {withSchema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      )}
    </div>
  );
}
