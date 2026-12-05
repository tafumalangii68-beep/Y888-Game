import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Highlight } from "./Highlight";

type Props = { title: string; subtitle?: string; crumbs: Crumb[] };

/** Centered page heading used on every inner page (matches the design's "Y888 Features" style). */
export function PageHeader({ title, subtitle, crumbs }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-line/15">
      <div className="bg-dots absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" aria-hidden />
      <div
        className="absolute left-1/2 top-0 h-56 w-[640px] max-w-full -translate-x-1/2 rounded-full opacity-60"
        style={{ background: "radial-gradient(closest-side, rgb(240 0 232 / .28), transparent)" }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-4xl px-4 pt-8 pb-10 text-center sm:pt-10 sm:pb-12">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-5 text-[34px] leading-tight font-extrabold tracking-tight sm:text-5xl">
          <Highlight text={title} />
        </h1>
        {subtitle && <p className="mx-auto mt-3 max-w-2xl text-base text-muted sm:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}
