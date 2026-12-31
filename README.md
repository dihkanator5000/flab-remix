# The F Lab — Editorial Brand-Book Remix

A React + Vite remix of [theflab.co](https://www.theflab.co/) (The F Lab — Wedding & Events Planner, Hanoi & Ho Chi Minh City), art-directed as a **luxury editorial brand book**. The current **v3** pass keeps the editorial voice but replaces the rounded/pill language with **sharp geometry, liquid-glass surfaces, pointer 3D tilt and kinetic type** — see [“v3 interaction layer”](#v3-interaction-layer-sharp--liquid-glass--3d).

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
| Surfaces | Sharp corners (`2–6px`, no pills), flat paper cards + real liquid-glass panels, hairline borders, tinted long shadows |
| Layout | 1160px editorial container, centered single-column where it suits, asymmetric 2-col splits elsewhere |
| Motion | Blur-fade word reveals, container text flip, count-up stats, 3D pointer tilt + glare, drag/swipe carousel with a liquid-glass dock, scroll reveals — all disabled/honoured under `prefers-reduced-motion` |

## Page structure (`src/components/`)

`Navbar` → `Hero` (5-slide carousel) → `Introduction` (01) → `Team` (02) → `Stats` (number ticker band) → `Vision` (03) → `Tailored` (04) → `Works` (05) → `Services` (06) → `Testimonials` (07) → `Cta` (08) → `Blog` (09) → `About` (10) → `Contact` (11) → `Footer`.

- `src/data/content.ts` — single source of truth for copy, links, images, services, works, posts, testimonials.
- `src/hooks/useReveal.ts` (scroll reveal + scroll-past sweep), `src/hooks/usePrefersReducedMotion.ts`, `src/hooks/useInView.ts`, `src/hooks/useTilt.ts`
- `src/components/Icons.tsx` — stroke icon set (no emoji icons).
- `src/components/LiquidGlass.tsx` — SVG-displacement liquid glass (adapted from the Aceternity registry); `FlipWords.tsx`, `BlurWords.tsx`, `StatTicker.tsx`, `Stats.tsx`.
- `src/index.css` — the full design system (sharp tokens, glass, tilt, kinetic type, giant footer).

## v3 interaction layer (sharp × liquid glass × 3D)

The second redesign pass follows the requested Aceternity references while keeping the real content and the editorial palette.

- **Sharp shape language.** Every pill/circle is gone: buttons, chips, tags, socials, arrows, dots and cards use a `2–6px` radius (`--r-xs … --r-lg`); icon buttons are squares.
- **Liquid glass** (`components/LiquidGlass.tsx`, adapted from the Aceternity `liquid-glass` registry). A Snell's-law displacement map is generated on a canvas and applied as an SVG `backdrop-filter: url(#id)` with chromatic aberration + frost. Chromium refracts; Safari/Firefox get a frosted panel; `prefers-reduced-transparency` gets an opaque one. Used on the carousel control dock, the intro location badge and the CTA panel over a photo.
- **3D card effect** (`hooks/useTilt.ts` + `.tilt` / `.tilt__glare`). Works and service cards rotate on pointer position with a tracked glare and inner-image parallax (`--mx/--my/--px/--py`); disabled for touch pointers and reduced motion.
- **Container text flip** (`components/FlipWords.tsx`): the hero cycles the five real service names with a 3D blur flip and a width-morphing mask.
- **Blur-fade-in text** (`components/BlurWords.tsx`): headings stagger in word-by-word from blurred/lowered states (the hero runs immediately, section headings on scroll).
- **Number ticker** (`components/StatTicker.tsx` + `Stats.tsx`): `8+ / 02 / 05` count up with an ease-out quart when the band enters view; the fourth cell is the real “Local & worldwide” line.
- **Carousel upgrade:** directional drag/swipe (46px threshold) plus arrows/dots/keyboard, a liquid-glass control dock, caption + counter, stable autoplay that pauses on hover/focus and is fully off under reduced motion.
- **Navbar dark shadow:** the blurred bar gains a deep espresso shadow + hairline after scroll; a dark mono top utility bar was added; an IntersectionObserver scrollspy (with top/bottom edge fallbacks) marks the current section; the mobile overlay keeps Escape-to-close and scroll lock.
- **Footer big text:** a giant outlined `THE F LAB` wordmark (`clamp(3.1rem, 13.6vw, 12.5rem)`, stroke → fill on hover) plus a large serif CTA row.
- **Skip link** and a focusable `main#top` target for keyboard users.

New files: `components/{LiquidGlass,FlipWords,BlurWords,StatTicker,Stats}.tsx` and `hooks/{useInView,useTilt}.ts`.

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

### v3 verification (live browser, 1440×900 + 390×844 emulation)

- `npm run build` passes (41 modules; CSS 34.0 kB / JS 264.2 kB) and `npm run lint` passes — the only warnings are intentional `set-state-in-effect` sync for ResizeObserver / IntersectionObserver / rAF / matchMedia.
- All three `.liquid-glass` surfaces report `data-refract="true"` with a live SVG filter and a `backdrop-filter: url(#…)` in Chromium.
- The tilt handler writes `perspective(…) rotateX(…) rotateY(…)` plus parallax custom properties on pointer move; 12 tilt cards (6 works + 6 services).
- The ticker settles on `8 / 02 / 05`; the hero flip word cycles; 12 heading groups / 43 word spans use blur-fade.
- Reduced-motion emulation: autoplay does not advance past the 6.5 s window, all 37 reveal nodes and blur words are visible, and manual Next still advances the slide.
- Mobile 390 px: the topbar fits with no overflow, the hero is single-column, the glass dock is 329 px wide, the overlay opens with 7 links + scroll lock and closes on link tap (`#works` top ≈ 98 px under the header).
- A full scroll-through produced **0 console errors**, **0 broken images** and **no horizontal overflow** at 1440 px or 390 px; the scrollspy reaches `Contact Us` at the page bottom.
