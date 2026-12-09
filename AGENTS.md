# AGENTS.md — Engineering & Architecture Guide (`web-delta`)

This repository is a pure **Astro + Tailwind CSS v4 + TypeScript (strict)** Italian restaurant website inspired by classic editorial hospitality design, with built-in **Yelp** integration hooks and **Zero-JS by default**.

Follow every rule in this document when adding sections, editing content, or adjusting the theme.

---

## 1. Folder Map

```text
src/
├── assets/                 # Local images processed via astro:assets (<Image /> / <Picture />)
├── components/
│   ├── ui/                 # Reusable, content-agnostic primitives (BrandLogo, Button, Card, Container, Section, Heading, Badge, AwardBadge, StarRating, MenuDishItem, DishShowcasePanel, FormField, Modal, ItalianAccentBar, ScrollConnector, SocialIcons)
│   ├── layout/             # Global chrome (Header, HeaderNav, MobileMenu, MobileBottomBar, Footer, GlobalModals, SeoHead)
│   └── sections/           # Independent page sections (LogoCurtain, HeroCarousel, EditorialTicker, EditorialIntro, CredentialsStrip, DiningMomentsSection, SplitFeature, OverlayBanner, AwardsStrip, YelpReviewsSection, SocialConnect, NewsletterBanner, PageHeader, MenuTabsSection, LocationSection, EditorialGridSection, EventsGridSection, InteractiveFormSection, PromoModal, ReservationModal, NewsletterModal)
├── content/
│   └── events/             # Astro Content Collection (Markdown files for upcoming restaurant events)
├── content.config.ts       # Astro 5 Content Layer schema for events
├── data/                   # Single source of truth for all copy, links, menus, and integrations
│   ├── types.ts            # Shared TypeScript interfaces
│   ├── site.ts             # Brand, global SEO, address, hours, phone, socials, JSON-LD
│   ├── navigation.ts       # Main nav, dropdowns, header CTA, footer links, mobile bottom bar
│   ├── yelp.ts             # Yelp business URL, Yelp Guest Manager, and reviews mode
│   ├── modals.ts           # Global Reservation & Newsletter modal copy/options
│   ├── home.ts             # Homepage section content & promo modal config
│   ├── menus.ts            # Dinner, Lunch, and Wines & Aperitivi menus
│   └── pages.ts            # Inner pages copy, salons, policies, gift cards, careers, press, contact
├── layouts/
│   └── BaseLayout.astro    # HTML shell, self-hosted fonts, ClientRouter View Transitions, global CSS, modals slot
├── lib/                    # Progressive client/server helpers (siteMotion.ts, homeEffects.ts, logoCurtain.ts, diningMoments.ts, heroCarousel.ts, menuTabs.ts, menuMedia.ts, interactiveForms.ts)
├── pages/                  # Route assemblers ONLY: import BaseLayout, sections, and data
└── styles/
    └── global.css          # Design system tokens (@theme), base rules, modal & scroll-reveal CSS
```

---

## 2. Design System Tokens (`src/styles/global.css`)

**Never use raw hex values or arbitrary Tailwind values** (e.g., `bg-[#123456]`, `p-[19px]`, `text-[15px]`) inside components. Always use the semantic tokens defined in `src/styles/global.css`.

### Colors — Osteria Contemporánea Palette
| Token (`@theme`) | Tailwind Utilities | Purpose |
| :--- | :--- | :--- |
| `--color-surface` | `bg-surface` | Primary warm travertine canvas (`#f6f1e8`) |
| `--color-surface-elevated` | `bg-surface-elevated` | Aged sand / linen cards & elevated bands (`#ede5d8`) |
| `--color-surface-accent` | `bg-surface-accent` | Deep Tuscan olive feature panels (`#2f3e2e`) |
| `--color-surface-dark` | `bg-surface-dark` | Roasted espresso footer, ticker, modals & scrims (`#1c1714`) |
| `--color-ink` | `text-ink` | Warm espresso primary copy & headings (`#211c18`) |
| `--color-ink-muted` | `text-ink-muted` | Warm stone secondary copy, hours & descriptions (`#635950`) |
| `--color-ink-inverse` | `text-ink-inverse` | Warm ivory text on dark or olive surfaces (`#f8f4ed`) |
| `--color-brand-primary` | `bg-brand-primary`, `text-brand-primary` | Burnt terracotta — primary CTAs (`Reservations`), active nav & accents (`#9e472c`) |
| `--color-brand-primary-hover` | `hover:bg-brand-primary-hover` | Primary CTA hover state (`#823720`) |
| `--color-brand-secondary` | `bg-brand-secondary`, `text-brand-secondary` | Deep olive — secondary CTAs & architectural highlights (`#2f3e2e`) |
| `--color-brand-secondary-hover` | `hover:bg-brand-secondary-hover` | Secondary CTA hover state (`#222e21`) |
| `--color-brand-crimson` | `bg-brand-crimson`, `text-brand-crimson` | Warm clay highlight on dark espresso/olive surfaces (`#c27d56`) |
| `--color-yelp` | `bg-yelp`, `text-yelp` | Official Yelp accent for attribution badges (`#d32323`) |
| `--color-border` | `border-border` | Limestone hairline borders & dividers (`#dfd5c5`) |
| `--color-border-strong` | `border-border-strong` | High-contrast sand borders & outline controls (`#bfb29e`) |

### Typography (Self-Hosted via `@fontsource`)
* `font-script` — **Cormorant Garamond** (400, 400 italic, 500, 600): High-contrast editorial display serif for hero headlines, italic titles, and brand signature.
* `font-sans` — **DM Sans** (400, 500, 600): Contemporary humanist sans for navigation, eyebrows, badges, and buttons.
* `font-serif` — **EB Garamond** (400, 400 italic, 500): Editorial body copy, menu items, and form labels.

### Layout, Spacing & Motion
* **Containers:** `max-w-prose` (`48rem`), `max-w-site` (`75rem`), `max-w-wide` (`90rem`) — always prefer `<Container size="..." />`.
* **Section Vertical Rhythm:** `py-section-sm` (`4rem`), `py-section-md` (`5.5rem`), `py-section-lg` (`7.5rem`), `min-h-hero` (`38rem`), `min-h-hero-lg` (`48rem`).
* **Radii:** `rounded-none`, `rounded-sm` (`0.375rem` architectural buttons/cards/modals), `rounded-full` (social icons/badges/monogram).
* **Shadows:** `shadow-header`, `shadow-card`, `shadow-modal`.
* **Motion:** Astro `<ClientRouter />` View Transitions, Hero Ken Burns drift (`.hero-slide-active .hero-slide-media`), `.hero-cascade-1..4`, `.editorial-marquee`, `.nav-link-editorial`, and `.revealable` + `.reveal-stagger` (all honoring `prefers-reduced-motion`). Always bind client scripts via `astro:page-load`.

---

## 3. Mandatory Component Rules

1. **Strict Content / UI Separation:**
   - Never hardcode paragraphs, nav links, menus, phone numbers, hours, or ARIA copy directly inside `.astro` components.
   - Put global config in `src/data/site.ts`, nav in `src/data/navigation.ts`, Yelp config in `src/data/yelp.ts`, and page data in `src/data/<page>.ts`.
2. **Typed Props:** Every `.astro` component must declare `interface Props { ... }` in its frontmatter.
3. **File Size Limit:** Keep every component under **~120 lines**. Extract sub-parts to `src/components/ui/` or data to `src/data/` if a file grows larger.
4. **Thin Pages:** Files in `src/pages/` only compose `BaseLayout`, section components, and imported data objects.
5. **Zero-JS by Default:** Keep pages static HTML/CSS. Use native `<dialog>` and lightweight progressive `<script>` blocks only where genuine user interaction is required.

---

## 4. Common Workflows

### How to Add a New Section
1. Define the section's TypeScript interface in `src/data/types.ts`.
2. Add the actual copy/data in `src/data/<page>.ts`.
3. Create `src/components/sections/<SectionName>.astro` (< 120 lines), accepting typed `Props` and composing primitives (`Section`, `Container`, `Heading`, `Button`, `Card`).
4. Import and mount the section in `src/pages/<page>.astro` passing data as props.

### How to Edit Copy, Hours, Menus, or Links
* **Brand, address, phone, hours, SEO, socials:** Edit `src/data/site.ts`.
* **Navigation & footer links:** Edit `src/data/navigation.ts`.
* **Page copy & cards:** Edit `src/data/home.ts`, `src/data/menus.ts`, or `src/data/pages.ts`.

### How to Change the Theme
* Edit ONLY the `@theme` tokens in `src/styles/global.css`. Because components strictly reference semantic tokens, updating a color or font updates the entire site consistently.

### How to Activate Yelp Integration
Edit `src/data/yelp.ts`:
1. Set `configured: true`, `businessUrl`, and `businessId`.
2. **Reservations (Yelp Guest Manager):** Set `reservations.mode` to `'yelp-guest-manager'` (iframe) or `'external-link'` and fill `bookingUrl` / `embedIframeUrl`.
3. **Reviews:**
   - `'embed'`: Paste official desktop Yelp review embed snippets in `reviews.widgetEmbedHtml`, or maintain curated excerpts.
   - `'widget'`: Paste a third-party review widget snippet in `reviews.widgetEmbedHtml`.
   - `'api'`: Requires a paid Yelp Places API subscription, an Astro server adapter (`output: 'server'`), a server endpoint `/api/yelp-reviews` using `YELP_API_KEY` from `.env`, and HTTP caching strictly `< 24 hours` per Yelp Terms of Use.

---

## 5. Verification Commands

Run these commands before committing or concluding any task:

```powershell
pnpm check     # TypeScript & Astro diagnostics (astro check)
pnpm build     # Production static build verification (astro build)
pnpm verify    # Runs both check and build sequentially
pnpm dev       # Local development server
```
