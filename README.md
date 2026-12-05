# Y888 Game Website

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Lucide icons. All 12 pages are statically prerendered Server Components; only the mobile menu, active-nav indicator, games filter and contact form ship client JS. The FAQ accordion uses native `<details>` (zero JS).

## Commands

```bash
npm run dev        # local dev server
npm run build      # production build
npm start          # serve production build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run images     # re-render original artwork (scripts/build-images.mjs) to WebP
```

## Configuration

Copy `.env.example` to `.env.local` and fill in **verified** values only:

- `NEXT_PUBLIC_SITE_URL`: your real domain (used for canonical URLs, sitemap, Open Graph). **Set this before deploying.**
- `NEXT_PUBLIC_APK_URL`: the Download APK button stays disabled until this is set.
- `NEXT_PUBLIC_APK_VERSION` / `_SIZE` / `_MIN_ANDROID` / `_UPDATED`: show "Shown when verified" until set.
- `NEXT_PUBLIC_SUPPORT_EMAIL`: enables the contact form (opens the visitor's email app) and shows the address.
- `NEXT_PUBLIC_LOGIN_URL` / `NEXT_PUBLIC_REGISTER_URL`: otherwise Login/Register point to `/download`.
- `NEXT_PUBLIC_WELCOME_BONUS`: only shown on the homepage card when set.
- Social links: only rendered when set.

## Structure

```
app/                 pages, layout, sitemap.ts, robots.ts, icon.svg
components/          Header, Footer, NavLinks, MobileMenu, ButtonLink, GameCard,
                     FeatureCard, PageHeader, Breadcrumbs, FaqAccordion, DownloadButton,
                     CtaBanner, LegalLayout, GameFilter, ContactForm, JsonLd
lib/                 site config, games, FAQs, SEO helper
public/hero|games|images/   optimized WebP artwork (+ og-image.jpg)
scripts/build-images.mjs    SVG source for all artwork
```
