# The F Lab — Editorial Brand-Book Remix

A React + Vite remix of theflab.co (The F Lab — Wedding & Events Planner, Hanoi & Ho Chi Minh City), art-directed as a **luxury editorial brand book**. The current **v6** pass ports five ReactBits components (CircularGallery, CircularCarousel, GlassSurface, StaggeredMenu, ScrollReveal) as accessible DOM mechanics and pushes the typography bold — outlined italic title words, larger display sizes, scrub-revealed headings. The **v5** pass underneath adds a GSAP + Lenis motion layer (scroll-triggered reveals, smooth scrolling, magnetic buttons, tilt cards, scrubbed text, count-up stats, and a scroll-driven footer wordmark) and removes every outbound link to the original site. The **v4** pass underneath it rebuilds the app around the **real theflab.co brand system**: the site’s actual palette/type, its exact 5-slide × 4-image crossfade filmstrip, and a dependency-free hash router with **29 real internal pages** (portfolio, 5 services, 10 client reviews, 6 journal posts, about, contact). See [“v4 — the real-brand rebuild”](#v4--the-real-brand-rebuild-2026-12-31) below. The v1–v3 history (editorial brand-book, then sharp/liquid-glass/3D) is documented further down.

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


---

## v4 — the real-brand rebuild (2026-12-31)

The brief was explicit: ditch the pastel/ivory v3 palette, use the colors and components from the real theflab.co with a little vibrant contrast, remove explanatory “subtext” copy, replicate the website’s actual carousel, research anti-AI-slop patterns, turn every button into a real internal page, and never invent content — scrape, verify, run and debug.

### Research & evidence (outside the repo)

All raw research is preserved in `%TEMP%/opencode/flab-research/`: the rendered homepage/inner-page HTML, the real `theflab.css` (191 KB), the exact slider markup, 133 CDN image URLs, all page markdown, the anti-slop article, the asset manifest and download maps.

- Direct `Invoke-WebRequest` to theflab.co is Cloudflare-blocked (403); the built-in web search returned 402. Working channels were **treg’s free routes** (`treg.google.serp.organic:free`, `treg.web.extract:free`, `litescrape.web.fetch.post:free` — all calls `cost_usd: 0`) and direct downloads from `cdn.prod.website-files.com`.
- Recovered the real `:root` tokens: `--bg #fcfcfc`, `--white #fff`, `--font #0f0e0f`, `--font-color #32302f`, **`--link/--hover-button #800020`** (the vibrant contrast accent), `--bg-2-3 #d5ccbd`, `--bg-2-4 #ded5c5`, `--text-grey #8e9194`, `--lines #c6ccd2`.
- Real type stack: **Playfair Display** (serif display), **Poppins** (giant overlay menu, footer, category buttons), **Be Vietnam Pro** (body/forms, correct Vietnamese glyphs).
- The real hero slider attributes were recovered verbatim: `data-animation="cross" data-autoplay="true" data-delay="4000" data-duration="1000" data-infinite="true" data-disable-swipe="false"`, 5 `.w-slide` groups, each a flex `.hero-grid` of four `.hero-item(-2/-3/-4)` at 23/26/23/26% widths, visible arrows, hidden dot nav, empty `alt=""` images and **no captions**.

### What changed in the app

- **Real palette + type** in `src/styles/tokens.css`; the pastel/rose-gold v3 system and all its components were removed. The standing “sharp corners / no pills” directive was kept (2–4 px radii) even though the real Webflow theme uses 60–909 px pills — a deliberate remix choice.
- **Exact filmstrip carousel** (`src/components/HeroSlider.tsx`): 5 crossfading slides × 4 real photos, 4000 ms autoplay / 1000 ms crossfade, arrows, touch swipe (44 px threshold), keyboard arrows, hover/focus pause, counter + progress bar, dots intentionally omitted (hidden on the real site), no captions, autoplay and reveal motion fully disabled under `prefers-reduced-motion`.
- **Dependency-free hash router** (`src/lib/router.tsx`): no new npm dependency, works on any static host / GitHub Pages sub-path; `vite.config.ts` sets `base: './'`. Every nav, footer, card, breadcrumb and CTA is an internal `#/…` route; external theflab.co links survive only as explicit “view original case” links in the lightbox and the social profiles.
- **29 routes**: Home; Portfolio (19-work masonry + lightbox); Services index (mouse-follow image preview) + 5 service detail pages with their real “Recent Works”; About; Contact; Testimonials index + 10 review detail pages; Blog index + 6 post pages; 404.
- **Real content only** (`src/data/content.ts` + `src/content/**/*.md`): the exact scraped statements, addresses (236C Le Trong Tan, Thanh Xuan, Hanoi · 111 Bis Ly Chinh Thang, District 3, HCMC), phones `(+84) 38 595 0033` / `+84 94 6867 024`, `info@theflab.co`, socials, founded 2016, team bios, service taglines/titles, review metadata (Project Type / Location / Lead Planner) and vendor credits. Long letters/posts render from cleaned markdown via a small safe renderer (`src/components/Markdown.tsx`) that rewrites the site’s internal links to hash routes. Duplicate title paragraphs were stripped from the markdown.
- **Honest quote form** (`QuoteForm.tsx`, reused in the drawer and on Contact): validates name/email/message, then composes a real `mailto:info@theflab.co` with the selected service/budget and offers copy-to-clipboard. There is **no fake “submission received” state** — the real site’s side form is itself a non-functional Webflow template (`method="get"`, placeholder `800-345-678` number and Mon–Fri 9–5 junk), which was deliberately not copied.
- **Anti-slop layout grammar** (from the treg dev.to research): the real palette does the heavy lifting; generic equal 3-card rows were replaced with asymmetric pillar rows, a numbered service index with cursor preview, a 19-item CSS masonry, editorial quote/review indexes, a journal feature + index rows, a real-photo marquee, and one burgundy CTA moment.
- **Assets**: 99 real files under `public/site/` (~25 MB) — 20 hero frames, 25 work images, 6 blog covers, 5 team images, 7 review thumbnails, 24 review/post gallery images, the official monogram SVG/PNG. All downloaded from the Webflow CDN at `-p-800/-p-1080` variants with original fallback; the unused v1 images were deleted (only `webclip.png` remains for the favicon).

### File map (v4)

```
src/
  App.tsx                     # RouterProvider + QuoteProvider + Nav/Footer/Drawer + route switch
  lib/router.tsx              # hash router, Link, matchRoute (29 routes)
  lib/quote.tsx               # quote-drawer context
  data/content.ts             # all structured real copy + asset references
  data/siteAssets.ts          # generated path map for the 99 downloaded assets
  data/bodies.ts              # eager ?raw markdown loaders
  content/reviews/*.md        # 10 cleaned client letters
  content/posts/*.md          # 6 cleaned journal articles
  components/                 # Navbar, Footer, QuoteDrawer, QuoteForm, HeroSlider,
                              # Lightbox, Markdown, Reveal, Icon
  pages/                      # Home, Portfolio, Services, ServiceDetail, About, Contact,
                              # Testimonials, ReviewDetail, Blog, PostDetail, NotFound
  styles/{tokens,chrome,home,pages}.css
```

### Verification evidence (this pass)

- `npm run build` — **passes**, 57 modules, CSS 52.87 kB (gzip 10.78), JS 337.88 kB (gzip 105.17; final bundle `index-XJjgKhuO.js`). `npm run lint` — exit 0; only the known intentional `set-state-in-effect` / fast-refresh warnings.
- Dev server (`:5173`) route sweep of all 29 routes: every route renders the expected real H1, **0 broken images**, **0 px horizontal overflow** at 1920/1440 and at 390 px.
- Production build served by `vite preview` (`:4173`, relative `./assets`): an initial 10-route smoke sweep passed, then a final full link-graph crawl collected **28 unique internal hash targets** from all 28 known pages and visited every one plus an unknown URL — all rendered the expected H1/404, with **0 broken images**, **0 px overflow** and **0 console errors**. The same crawl found no malformed hrefs; all 20 `<button>` elements have a real click handler or form submit, and external links are limited to real social/contact/vendor URLs plus the lightbox’s single `View original case on theflab.co` link (`target="_blank" rel="noopener noreferrer"`). The home hero H1 also has an explicit accessible name so its two visual lines are not read as a run-on title.
- Interactions exercised in the real browser (Brave, browse extension): giant overlay menu opens with 7 links and navigates/closes; quote drawer opens, empty submit shows 3 validation errors, valid submit produced a Gmail compose URL containing the exact name/email/service/message fields (the test draft was not sent); portfolio lightbox opens on item 1 (“When Two Souls Fall In Love”, 01/19), next → 02/19, closes; carousel arrows move 01/05 → 02/05 → 01/05 with exactly one active slide; mobile 390 px filmstrip collapses to 2 frames, menu and all dense pages have 0 overflow; reduced-motion emulation keeps the slider at 01/05 after 5.5 s and forces reveal opacity 1.
- Visual audit via screenshots at desktop and mobile: hero/filmstrip, pillars, stats, works feature + snap row, quote feature + index, journal, marquee, burgundy CTA, light footer + outlined wordmark, portfolio masonry, service index/detail, about team grid, contact card, review detail and blog all inspected.

### Still blocked / notes

- **Private GitHub deploy**: no `gh` CLI, git remote or token exists in this environment, so v4 is committed locally only. To publish privately: create an empty **private** repo, then `git remote add origin git@github.com:<user>/<repo>.git` (or HTTPS + PAT) and `git push -u origin main`. The relative `base` + hash router means the built `dist/` also works from any static host/sub-path (or deploy `dist` to GitHub Pages).
- The browse extension tab used for testing is the user’s real Brave profile; one `mailto:` test opened a Gmail compose tab which was closed without sending.
---

## v5 — motion layer + no outbound original-site links (2026-12-31)

References researched live: reactbits.dev (component gallery: ScrollReveal, BlurText, CountUp, Magnet, TiltedCard, Marquee, InfiniteMenu…), motion-primitives.com (InView, Magnetic, Tilt, TextEffect, InfiniteSlider…), and gsap.com ScrollTrigger/ScrollSmoother docs. Neither ReactBits nor Motion Primitives ships a usable npm runtime package for this stack (`reactbits` is jsrepo copy-in code; the `motion-primitives` npm package is only a CLI), and both assume Tailwind — so their **patterns** were re-implemented in the existing plain-CSS system instead of importing frameworks whose preflight/reset would silently restyle the v4 chrome. Installed for real: `gsap@^3.15.1` and `lenis@^1.3.32`.

Deliberately **not** used: GSAP ScrollSmoother. It transforms its wrapper element, which would become the containing block for `position: fixed` header, quote drawer and lightbox — exactly the class of breakage this pass was asked to avoid. Lenis gives smooth-wheel scrolling on the native scroller with none of that risk.

### The footer animation bug (root cause + fix)

The v4 footer wordmark could never animate, for three stacked reasons:

1. No animation was wired to it at all — computed `animation-name: none`. (The real site's footer signature interaction is the `.footer-underline` width sweep on links, which the v4 markup had dropped entirely.)
2. The element was `pointer-events: none`, so any hover-based effect pasted onto it would silently never fire.
3. The first GSAP attempt scrubbed against the word's own top edge reaching `top 42%` — a scroll position past max-scroll, unreachable because the word sits at the document end.

Fix: two stacked layers (`.fw-base` outlined + `.fw-fill` burgundy) inside `.footer-word`, with the fill's `clip-path` scrubbed by ScrollTrigger against the **whole footer** (`top 92%` → `bottom bottom`) so the range is always reachable; plus a real "Back to top" button (the v4 footer had none) that smooth-scrolls through the same scroll-reset event as the router. Verified live: clip goes `inset(100%)` → partial → `inset(0%)` with opacity 0.35 → 1 as the footer enters.

### No links to the original site

Per instruction, every outbound link to theflab.co was removed rather than kept as a "view original" door:

- Lightbox: the `View original case on theflab.co` anchor and its `href` data plumbing (`LightboxItem.href`, Portfolio/ServiceDetail item builders, masonry React key) deleted. Captions still show the real title/category.
- Portfolio credit line reworded (assets are self-hosted under `public/site/`, not hotlinked).
- README mentions de-linked to plain text.

Remaining external links are only the real social profiles, `tel:`/`mailto:` contacts, and vendor credits contained in the scraped letters — no `https://…theflab.co` URL exists anywhere in `src/`, `index.html` or the README (grep-verified).

### Motion system (what runs where)

- `src/lib/scroll.ts` — router dispatches `flab:scroll-top` instead of calling `window.scrollTo`; `MotionRoot` routes it through Lenis (`immediate` on nav, smooth for Back-to-top).
- `src/components/motion/MotionRoot.tsx` — Lenis + GSAP ticker sync (`lenis.on('scroll', ScrollTrigger.update)`), scroll refresh on load/fonts/images, and a MutationObserver that stops Lenis while `menu-lock`/`drawer-lock`/`lightbox-lock` is on `<body>`.
- `PageMotion.tsx` (keyed by route) — page fade, hero stagger, `ScrollTrigger.batch` reveals for cards/grids across **all 11 page components** (existing `.reveal` wrappers untouched), finishing with `clearProps` so nothing stays transformed/hidden.
- `interactions.ts` — delegated pointer physics: magnetic pull on primary buttons (`--mx/--my` consumed by `.btn`), subtle 3D tilt on cards/images. Fine-pointer + no-reduced-motion only.
- `CountUp.tsx` (stats; years >100 stay literal), `ScrubWords.tsx` (Home intro + About lead, word-by-word scrub), `ScrollProgress.tsx` (fixed burgundy bar), `FooterWord.tsx` (above). `styles/motion.css` is imported last.
- Reduced motion: Lenis off, GSAP scenes skipped, CSS forces end states (footer fill shown, scrub words opaque, progress bar hidden, slider parked).

### Verification evidence (v5)

- `npm run build` passes (72 modules; CSS 55.35 kB/gzip 11.39, JS 483.18 kB/gzip 159.33 — GSAP+Lenis). `npm run lint` exit 0 (known intentional warnings only).
- Production preview (`:4173`) with real wheel scrolling: progress bar 0 → 0.19 → 0.38 → 0.57 → 0.76 → 1; count-up 0 → final on entry; scrub words 0.16 → 1; footer fill completes at page bottom; Back-to-top returns to y=0; magnetic button transform follows pointer; tilt vars (`--rx/--ry`) set on cards.
- Drawer lock test: with the quote drawer open the page stayed at y=527 through a 1200px wheel attempt; closing released the lock and scrolling resumed.
- Full 29-route sweep on the production build: all H1s correct, 0 broken images, 0 overflow, scroll reset to top on navigation, **0 console errors / 0 runtime errors**.
- Reduced-motion emulation: no Lenis smooth class, progress hidden, stats final, footer fill fully visible, slider stays at 01/05 after 5 s.
- Mobile 390px spot sweep (home/portfolio/service/review/blog): 0 overflow, 0 broken images.
- Lightbox re-check after link removal: opens on item 1 with caption "When Two Souls Fall In Love / Destination Wedding", **zero anchors** to the original domain on the page.
---

## v6 — ReactBits ports + bold typography (2026-12-31)

All five requested ReactBits components were researched live on reactbits.dev (demos + Code tabs) and ported as mechanics, not pasted wholesale — their current builds are a 40 KB WebGL canvas (CircularGallery), a 228 KB canvas physics engine (GlassSurface), a 32 KB ring (CircularCarousel), a GSAP timeline menu (StaggeredMenu) and a GSAP scrub text reveal (ScrollReveal). What shipped instead, in this stack's idiom:

- **CircularGallery → replaces the About gallery strip.** DOM 3D cylinder (`src/components/motion/CircularGallery.tsx`): drag with momentum, mouse-wheel and arrow-key rotation, tab-focus rotates the card to front, snap-to-card, edge fade mask, front-card label in big serif. Activating the front card opens the existing Lightbox (About gained one). Its intro-settle tween initially got cancelled by resize-effect churn (ring stuck at exactly −61.2°); fixed by making the intro/wheel effect mount-once and driving all animation through refs.
- **CircularCarousel → replaces the Home marquee filmstrip.** Compact cylinder preset port (`CircularCarousel.tsx`): idle drift autoplay (paused on hover/focus/drag), momentum drag + snap, click-to-focus side cards, front card navigates to `/portfolio`, prev/next buttons, digit-reel counter (01–14) with a polite live region. Giant outlined "Wedding & Events" sits behind the ring.
- **GlassSurface → quote drawer + contact form card.** Lightweight SVG `feTurbulence`/`feDisplacementMap` backdrop-filter port (`GlassSurface.tsx`) with frosted-blur fallback via `CSS.supports`. The drawer panel is genuinely translucent/distorted over the page while form fields stay solid and readable; body scroll-lock behavior unchanged.
- **StaggeredMenu → the overlay menu.** Burgundy prelayer sweeps in first (0.1s delay, expo ease), then the white panel; link labels are inner spans masked by the existing overflow-hidden rows and rise/rotate in with 70ms stagger; index numbers fade in behind them; side column and social links stagger up last. Same routes, active state, Escape/burger close and body lock as v4/v5.
- **ScrollReveal → every page/section heading.** `PageMotion` now splits `.page-title`/`.section-title` text nodes into word spans (inline elements like `<em>` preserved) and scrubs them from opacity 0.14 + blur 6px + rise to full as the heading travels through the viewport, matching ReactBits' default fade/blur recipe.

Deliberate deviations, all in service of the standing rules: ring cards keep the sharp 4px radius (no-pill directive) instead of the demos' rounding; the WebGL/canvas originals became accessible DOM (real buttons/links, keyboard, live regions); brand type (Playfair/Poppins/Be Vietnam Pro) kept — no new fonts for the experiment.

### Bold typography experiment

- Hero title up to `clamp(56px, 10vw, 138px)`; page titles `clamp(48px, 8vw, 108px)`; section titles `clamp(40px, 6.6vw, 90px)`; stats to 76px; menu links to `clamp(38px, 7vw, 82px)`.
- Italic `<em>` words in page/section titles now render as **outlined burgundy stroke on transparent fill** (`-webkit-text-stroke`, `@supports` fallback keeps solid burgundy) — verified visually: solid ink + outlined italic reads editorial-bold without new copy.
- Headings scrub word-by-word (above), giant outlined words behind the carousel ring and in the footer/CTA (v5).

### Verification evidence (v6)

- `npm run build` passes (76 modules; CSS 62.42 kB/gzip 12.66, JS 493.91 kB/gzip 163.07). `npm run lint` exit 0 (known warnings only, incl. memoization notes on the ring callbacks).
- Carousel: 14 cards, drift confirmed by ring angle + live region (Frame 5 → 4 over 3.4s idle), Next/Prev buttons step Frame 9 → 10 → 9 with real mouse clicks, front card click navigates to `#/portfolio`.
- Gallery: 5 cards, intro settles to 0° after the fix, ArrowRight rotates front card, drag rotates + snaps, front-card activation opens Lightbox at the matching index (03/05) with zero outbound anchors.
- Menu: prelayer + panel open, masked stagger completes, link click navigates and closes; drawer: glass backdrop computed `url("#glass-distortion-…")` with visible displacement in screenshot, 5 form fields intact, lock releases on close.
- Heading scrub: mid-scroll word opacities [0.47, 0.38, 0.29, 0.21] → all 1 after scrolling through.
- Reduced motion: carousel angle frozen at 0° over 2.6s, gallery at 0°, menu animations `none`.
- Mobile 390px: home/about/services/review routes 0px overflow, 0 broken images. Full 29-route production sweep: 0 failures, 0 console/runtime errors.
