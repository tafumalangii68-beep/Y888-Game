# Y888 Game Website

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Lucide icons. All 12 pages are statically prerendered Server Components; only the mobile menu, active-nav indicator, games filter and contact form ship client JS. The FAQ accordion uses native `<details>` (zero JS).

## Commands

```bash
npm run dev        # local dev server
npm run build      # production build
npm start          # serve production build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run photos     # optimize artwork in assets/photos/ into public/ (edge fade + WebP)
npm run logo       # rebuild the transparent logo from assets/brand/
npm run screenshots  # optimize real app screenshots from assets/screenshots/
npm run images     # re-render the SVG game-card art (scripts/build-images.mjs)
```

## Configuration

Copy `.env.example` to `.env.local` and fill in **verified** values only:

- `NEXT_PUBLIC_SITE_URL`: your real domain (used for canonical URLs, sitemap, Open Graph). **Set this before deploying.**
- `NEXT_PUBLIC_APK_URL`: overrides the default app link (https://66y888.com/?dl=fcgw46, set as `APP_LINK` in `lib/site.ts`) used by all Download APK buttons.
- `NEXT_PUBLIC_APK_VERSION` / `_SIZE` / `_REQUIRES` / `_MIN_ANDROID` / `_UPDATED` / `_UPDATED_ISO`: override the verified APK details set in `lib/site.ts` (V 5.1, 45 MB, Internet Connection, updated 15 December 2026).
- `NEXT_PUBLIC_SUPPORT_EMAIL`: overrides the default support email (worldwebsites906@gmail.com) shown in the footer/Contact page and used by the contact form.
- `NEXT_PUBLIC_LOGIN_URL` / `NEXT_PUBLIC_REGISTER_URL`: override the default app link for Login/Register.
- `NEXT_PUBLIC_WELCOME_BONUS`: only shown on the homepage card when set.
- Social links: only rendered when set.

## Structure

```
app/                 pages, layout, sitemap.ts, robots.ts, icon.svg
components/          Header, Footer, NavLinks, MobileMenu, ButtonLink, GameCard,
                     FeatureCard, PageHeader, Breadcrumbs, FaqAccordion, DownloadButton,
                     CtaBanner, LegalLayout, GameFilter, ContactForm, JsonLd
lib/                 site config, games, FAQs, SEO helper
assets/photos/       original artwork (sources for `npm run photos`)
assets/brand/        original logo (source for `npm run logo`)
public/hero, images, install, brand/   optimized WebP output (+ og-y888.jpg)
public/games/        SVG-rendered game cards (scripts/build-images.mjs)

Images are given new file names whenever their content changes, so the
Next.js image cache, CDNs and browsers never serve an old version.
```
