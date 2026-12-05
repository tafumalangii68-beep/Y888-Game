import { siteConfig } from "@/lib/site";
import { ButtonLink } from "./ButtonLink";

/** Login / Register. Uses official URLs when configured, otherwise points to the Download page (accounts are managed in the app). */
export function AccountButtons({ className = "", size = "sm" }: { className?: string; size?: "sm" | "md" }) {
  const sizing = size === "sm" ? "!min-h-[34px] !px-4 !text-[13px] !rounded-lg" : "w-full";
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <ButtonLink href={siteConfig.loginUrl ?? "/download"} variant="outline" className={sizing}>
        Login
      </ButtonLink>
      <ButtonLink href={siteConfig.registerUrl ?? "/download"} className={sizing}>
        Register
      </ButtonLink>
    </div>
  );
}
