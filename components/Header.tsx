import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";
import { AccountButtons } from "./AccountButtons";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/45 bg-bg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks />
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <AccountButtons />
          <ThemeToggle className="!size-9" />
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <AccountButtons className="hidden sm:flex" />
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
