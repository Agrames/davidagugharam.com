# Design spec

Technical reference for davidagugharam.com. The site is a single-page static
portfolio; everything below is enforced, not aspirational.

## Design tokens

All colour pairs hold WCAG AA. Defined in [src/styles/tokens.css](../src/styles/tokens.css).

```
--bg          #101213   deep ink charcoal page background
--surface     #181B1D   cards/rows on hover only
--text        #E8E6E1   warm off-white
--text-dim    #9A958C   secondary text, mono meta
--accent      #E0A458   terminal amber - links, eyebrows, focus, never large fills
--accent-dim  #8A6A3F   borders, underlines
--line        #2A2D2F   hairline rules
```

Typography: Instrument Sans (display 600 / body 400–500) + IBM Plex Mono
(meta rows, tags, dates, eyebrows, terminal line). Two families, self-hosted
via Fontsource, latin subsets. Scale: 12.5 / 14 / 16 / 18 / 24 / 36 / 56 /
80px-clamp.

Layout: 1080px max content column, continuous `--bg` page — sections are
separated by spacing, hairline rules, and mono eyebrows, never boxed panels.

## Page order

Hero (positioning line, mono subline, terminal animation, two CTAs) →
Projects → Certifications → Skills → Education & Experience → Contact footer.

## Motion

Exactly two effects, nothing else:

1. The hero terminal line types once on load (~3s) then rests with a static
   cursor. Under `prefers-reduced-motion: reduce` (or without JS) it renders
   its final state statically.
2. Scroll-triggered fade + 8px rise on section entry — one
   IntersectionObserver, fires once per element, fully inert under reduced
   motion, and content is never hidden when JS is unavailable.

## Quality floor

- WCAG AA contrast everywhere; visible 2px accent focus rings; full keyboard
  navigation; skip link first in DOM; semantic landmarks; one `h1`;
  touch targets ≥ 44px.
- Lighthouse ≥ 95 in all four categories (asserted in CI).
- Total shipped JS < 50KB (currently ~1KB).
- No third-party requests except the Cloudflare analytics beacon.
- Content-Security-Policy without `unsafe-inline` — all CSS/JS forced into
  external files at build time.
- No CSS frameworks, no JS frameworks, no contact form, no localStorage.
