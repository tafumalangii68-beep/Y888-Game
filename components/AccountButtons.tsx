import { siteConfig } from "@/lib/site";
import { ButtonLink } from "./ButtonLink";

/** Login goes to our /login guide page; Register goes straight to the official app link. */
export function AccountButtons({ className = "", size = "sm" }: { className?: string; size?: "sm" | "md" }) {
  const sizing = size === "sm" ? "!min-h-[34px] !px-4 !text-[13px] !rounded-lg" : "w-full";
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <ButtonLink href="/login" variant="outline" className={sizing}>
        Login
      </ButtonLink>
      <ButtonLink href={siteConfig.registerUrl} className={sizing}>
        Register
      </ButtonLink>
    </div>
  );
}
