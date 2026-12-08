# astro-venezia

Website for **Venezia Osteria & Wine Bar** built with **Astro 5**, **Tailwind CSS v4**, and **TypeScript (strict)**.

## Features

- **Osteria Contemporánea Design System:** Warm travertine, burnt terracotta, deep Tuscan olive, and roasted espresso semantic tokens in `src/styles/global.css`.
- **Interactive Dish Showcase (`/menus`):** Tabbed dinner, lunch, and wine menus with dietary filters, live dish photography (`astro:assets` WebP), flavor intensity bars, and sommelier pairings.
- **View Transitions & Editorial Motion:** Astro `<ClientRouter />` transitions, Ken Burns hero carousel, kinetic marquee ticker, and staggered scroll reveals honoring `prefers-reduced-motion`.
- **Yelp Ready (`src/data/yelp.ts`):** Pre-wired for Yelp Guest Manager reservations, embedded or API-backed reviews, and JSON-LD `sameAs` local SEO.
- **12 Static Routes:** `/`, `/menus`, `/location`, `/events` (Content Collection), `/order-online`, `/private-dining`, `/about-us`, `/our-policies`, `/gift-cards`, `/careers`, `/press`, `/contact`.

## Commands

```powershell
pnpm install   # Install dependencies
pnpm dev       # Start local dev server
pnpm check     # TypeScript & Astro diagnostics
pnpm build     # Production static build
```

See [AGENTS.md](./AGENTS.md) for the architecture map, design tokens, and authoring rules.
