import { Highlight } from "./Highlight";

export function SectionHeading({ title, subtitle, as: Tag = "h2", className = "" }: { title: string; subtitle?: string; as?: "h2" | "h3"; className?: string }) {
  return (
    <div className={`text-center ${className}`}>
      <Tag className="text-[26px] leading-tight font-extrabold tracking-tight sm:text-[32px]">
        <Highlight text={title} />
      </Tag>
      {subtitle && <p className="mx-auto mt-2 max-w-2xl text-muted">{subtitle}</p>}
    </div>
  );
}
