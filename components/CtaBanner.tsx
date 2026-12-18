import Image from "next/image";
import type { ReactNode } from "react";
import { Highlight } from "./Highlight";

type Props = { title: string; text?: string; image: string; imageAlt: string; imageW: number; imageH: number; action?: ReactNode };

/** Wide promotional strip with artwork on the right (e.g. "Join the Y888 Gaming Community"). */
export function CtaBanner({ title, text, image, imageAlt, imageW, imageH, action }: Props) {
  return (
    <div className="card relative overflow-hidden px-6 py-7 sm:px-10 sm:py-9">
      <div
        className="absolute -right-10 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full opacity-70"
        style={{ background: "radial-gradient(closest-side, rgb(240 0 232 / .35), transparent)" }}
        aria-hidden
      />
      <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <h2 className="text-2xl leading-snug font-extrabold sm:text-[28px]">
            <Highlight text={title} />
          </h2>
          {text && <p className="mt-2 max-w-xl text-muted">{text}</p>}
          {action && <div className="mt-5">{action}</div>}
        </div>
        <Image src={image} alt={imageAlt} width={imageW} height={imageH} sizes="(min-width:640px) 260px, 60vw" className="art h-auto w-56 shrink-0 sm:w-64" />
      </div>
    </div>
  );
}
