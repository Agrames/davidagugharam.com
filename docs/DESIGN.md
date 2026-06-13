# Design spec

Technical reference for davidagugharam.com. The site is a single-page static
portfolio; everything below is enforced, not aspirational.

## Design tokens

All colour pairs hold WCAG AA. Defined in [src/styles/tokens.css](../src/styles/tokens.css).

```
--bg          #101213   deep ink charcoal page background
--surface     #181B1D   subtle raised surface
--text        #E8E6E1   warm off-white
--text-dim    #9A958C   secondary text, mono meta
--accent      #E0A458   terminal amber - links, eyebrows, italic accents, focus
--accent-dim  #8A6A3F   borders, underlines, terminal rule
--line        #2A2D2F   hairline rules
```

Typography — editorial serif contrast:

- **Fraunces** (variable, optical-size + weight axes) for display headings and
  the footer email. High optical size (`opsz` 144) drives the high-contrast
  serif look; an italic cut in `--accent` is used for accent words.
- **Geist** (variable) for body copy.
- **IBM Plex Mono** for eyebrows, meta rows, tags, dates, and the terminal line.

Three families, self-hosted via Fontsource, `font-display: swap`. Display type
clamps up to ~120px. Section row names (certifications, education) and skill
group labels are also set in Fraunces so subsections read editorial, not
generic. Accent words use a warm `--accent → --accent-2` gradient via
background-clip (with a solid `--accent` fallback).

Layout: 1152px max content column, continuous `--bg` page — sections are
separated by spacing, hairline rules, and pinned mono eyebrows, never boxed
panels. Projects are large typographic entries (index number · serif title ·
summary · mono tags), not cards. CTAs are pill-shaped. A warm-amber + cool-teal
ambient glow (`.ambient`, pure radial-gradient — no blur filter, cheap on
mobile) pools light behind the hero for depth.

## Page order

Hero (positioning line, mono subline, terminal animation, two CTAs) →
Projects → Certifications → Skills → Education & Experience → Contact footer.

## Motion — immersive / cinematic

The page is meant to flow. Every effect below degrades to a fully visible,
static page under `prefers-reduced-motion: reduce` or with JavaScript disabled
(the hidden/animated states are only armed once a `html.js` class is set).

1. **Frosted-glass header** — transparent over the hero, then fades to a
   blurred, translucent glass bar (`backdrop-filter`, `-webkit-` prefixed for
   iOS/iPadOS) once the page is scrolled. Toggled by a `scrolled` class set
   from a passive scroll listener.
2. **Scroll reveals** — content fades and rises as it enters the viewport
   (one IntersectionObserver, fires once per element).
3. **Cinematic hero scrub** — the hero drifts up and fades as you scroll past
   it, via CSS scroll-driven animation (`animation-timeline: scroll()`) where
   supported; otherwise it simply stays put.
4. **Pinned section eyebrows** — each section's mono label sticks beneath the
   header while its content scrolls past, giving the page its sense of flow.

The ambient hero glow is intentionally static (no looping animation) — a
forever-running glow would repaint continuously and drain battery on phones.

## Quality floor

- WCAG AA contrast everywhere; visible 2px accent focus rings; full keyboard
  navigation; skip link first in DOM; semantic landmarks; one `h1`;
  touch targets ≥ 44px.
- Lighthouse: accessibility, best-practices and SEO ≥ 95 (CI errors).
  Performance is a CI warning — the design intentionally trades some of the
  performance score for an immersive, type-led experience (web fonts + motion).
- Total shipped JS < 50KB (currently ~1KB; motion is CSS-driven).
- No third-party requests except the Cloudflare analytics beacon.
- Content-Security-Policy without `unsafe-inline` — all CSS/JS forced into
  external files at build time.
- No CSS frameworks, no JS frameworks, no contact form, no localStorage.
