# The F Lab — Editorial Brand-Book Remix

A React + Vite remix of [theflab.co](https://www.theflab.co/) (The F Lab — Wedding & Events Planner, Hanoi & Ho Chi Minh City), art-directed as a **luxury editorial brand book**.

**Design inputs**

- **Moodboard:** [Minimal Portfolio Moodboard](https://vibrant.design/moodboards/0QYjdbw2WELC9cQZmIx7_) — centered single-column rhythm with generous margins, geometric sans body + serif accents, soft backgrounds + muted accents, flat rounded cards with subtle shadows, minimalist imagery, soft motion with `prefers-reduced-motion` support, carousel kept per brief.
- **Brandkit (luxury / editorial mode):** ivory · stone · espresso · muted rose-gold; the real F Lab calligraphic monogram (their own `logo.svg`) repeated as wordmark, badge, CTA watermark and contact-card watermark; paper grain; numbered brand-book section markers (`01 — Introduction` … `11 — Contact Us`); hairline rules and `Fig. 0x` figure captions.
- **Content:** all copy, links, phone/email, socials, services, bilingual blog titles and testimonials are taken from theflab.co. Photography is The F Lab's own, downloaded locally from their Webflow CDN into `public/images/`.

## Design direction at a glance

| Token / aspect | Choice |
| --- | --- |
| Canvas | Warm ivory `#f5f0e8` + fixed paper-grain overlay |
| Ink | Espresso `#241b16`, soft ink `#5e5047`, muted `#8c7d71` |
| Accent | Muted rose-gold `#b07a5c` / `#95644a`, clay surface `#e6d5c5` |
| Display | Playfair Display (500 / 400 italic accents) |
| Body | Outfit 300–600 |
| Labels | IBM Plex Mono, uppercase, tracked `.18em` |
| Surfaces | Flat rounded cards (`14px` / `22px`), hairline borders, soft long shadows |
| Layout | 1160px editorial container, centered single-column where it suits, asymmetric 2-col splits elsewhere |
| Motion | Scroll reveals (`IntersectionObserver`), carousel cross-fade + gentle Ken Burns, soft hovers — all disabled/honoured under `prefers-reduced-motion` |

## Page structure (`src/components/`)

`Navbar` → `Hero` (5-slide carousel) → `Introduction` (01) → `Team` (02) → `Vision` (03) → `Tailored` (04) → `Works` (05) → `Services` (06) → `Testimonials` (07) → `Cta` (08) → `Blog` (09) → `About` (10) → `Contact` (11) → `Footer`.

- `src/data/content.ts` — single source of truth for copy, links, images, services, works, posts, testimonials.
- `src/hooks/useReveal.ts`, `src/hooks/usePrefersReducedMotion.ts`
- `src/components/Icons.tsx` — stroke icon set (no emoji icons).
- `src/index.css` — the full design system.

## Scripts

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build
npm run preview  # preview production build
npm run lint     # oxlint
```

## Bugs investigated & fixed (v1 → v2)

| # | Bug (evidence) | Fix |
| --- | --- | --- |
| 1 | **Navigation dead.** `.nav-menu { display: none }` with no `.open` rule; hamburger shown on desktop too. Live probe: `navMenuDisplay: "none"`, `menuBtnDisplay: "block"`. | Real desktop nav (≥1040px) + full-screen mobile overlay with `aria-expanded`/`aria-controls`, Escape to close, scroll lock, auto-close on resize. |
| 2 | **Footer Instagram link overflow.** `.social-link` fixed at 36px contained `@theflab.weddingplanner` (scrollWidth 120px in a 36px pill). | Social handles are now normal pills; footer handle sits in the inquiries list. |
| 3 | **Vietnamese text corrupted.** Works/testimonials rendered “Ngổc & Việt” (should be **Ngọc & Việt**); blog title rendered “Chuẩn Bị Đám Cửư Bao Làu Thì Đủ?” (should be **Chuẩn Bị Đám Cưới Bao Lâu Thì Đủ?**). | Replaced with the exact UTF-8 strings from theflab.co; verified in the live DOM. |
| 4 | **Fabricated content.** Invented team members (Linh, Minh…), 3 invented couples, fake dates/locations, and “Wedding Do’s & Dont’s” used as a post title. | Removed all invented content. Team section now uses the real team photo + original copy; works are a real photo gallery with real service categories; blog lists the two real posts with their real category; all links point to real theflab.co URLs. |
| 5 | **Five `<h1>` elements** (one per carousel slide). | Single `<h1>` (“The F Lab — your Wedding & Events Planner”); slides are `role="group" aria-roledescription="slide"` with labels. |
| 6 | **Duplicated heading in split section** (kicker repeated the same title as the `<h2>` directly below). | Kicker is now a section meta label (`03 — Our Vision`), never repeating the heading. |
| 7 | **Undefined design tokens / utility classes.** `--text-xs` missing (`.kicker` fell back to 16px — live probe `kickerFontSize: "16px"`); `.text-accent`, `.uppercase`, `.tracking-wider`, `.block` used in JSX but never defined. | Full CSS rewrite with complete tokens; every class in JSX exists in `index.css`. |
| 8 | **Missing metadata.** `document.title` was `flab-remix`; no description, OG tags or icons. | Real title, description, theme-color, favicon and OG tags in `index.html`. |
| 9 | **Carousel effect churn / a11y gaps.** Autoplay effect depended on a `next` recreated each render; no pause on hover/focus; no keyboard controls; no reduced-motion opt-out; dots lacked labels. | Stable interval effect with functional updates; pauses on hover/focus; ArrowLeft/ArrowRight on the carousel; autoplay disabled under reduced motion; labelled controls, counter (`01 / 05`) and live captions. |
| 10 | **Placeholder gradient “images”.** Every visual was a CSS gradient div. | Real The F Lab logo + photography (locally hosted, lazy-loaded, `alt` text or `aria-hidden` when decorative). |
| 11 | **Emoji used as UI icons** (📷 📇 🎥 ✨ 🎉…) in services/contact/footer. | Replaced with a consistent custom stroke icon set (`Icons.tsx`). |

## Verified after the fix

- `npm run build` — passes (`tsc -b` + Vite, 34 modules).
- `npm run lint` — passes (oxlint, 0 warnings).
- Live page: `h1Count: 1`, desktop nav visible, 0 broken images after scrolling all sections, no horizontal overflow, mobile menu opens/closes via Escape and restores body scroll, carousel next/prev advances, all `href`s are real or in-page anchors.
