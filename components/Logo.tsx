import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Y888 Game home" className={`inline-flex items-center ${className}`}>
      <span
        className="text-[28px] leading-none font-black italic tracking-tight text-white sm:text-[30px]"
        style={{ textShadow: "0 0 1px #f000e8, 0 0 10px rgb(240 0 232 / .75), 2px 2px 0 #c000d9" }}
      >
        Y888
      </span>
    </Link>
  );
}
