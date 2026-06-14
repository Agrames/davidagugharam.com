# davidagugharam.com

Personal portfolio of David Agugharam — software engineering student building secure,
reliable software systems. Built and deployed from scratch: the site itself is the
first deployed project it showcases, with a live URL, CI quality gates, and strict
security headers.

**Live:** <https://davidagugharam.com>

## Stack

- [Astro](https://astro.build) — static output, islands architecture (the static
  shell is server-rendered; only the interactive pieces hydrate)
- [React](https://react.dev) + [Framer Motion](https://motion.dev) on Astro islands
  for the floating glass nav, rotating hero text, spring hovers, scroll reveals and
  pointer-tilt depth
- Vanilla CSS with design tokens in [src/styles/tokens.css](src/styles/tokens.css) —
  no CSS framework; token discipline is clearer in raw CSS at this size
- Self-hosted type — Clash Display (Fontshare) for headings, Geist (Fontsource) for
  body and all UI labels; no CDN requests
- Cloudflare Pages — push to `main` deploys production; PRs get preview URLs

## Architecture notes

- Design tokens, page order, motion rules, and the quality floor are documented
  in [docs/DESIGN.md](docs/DESIGN.md)
- Projects are an Astro content collection (`src/content/projects/`), one markdown
  file per project
- All motion (rotating hero text, scroll reveals, spring hovers, pointer tilt)
  respects `prefers-reduced-motion` via Framer Motion's `useReducedMotion`, and a
  `<noscript>` fallback keeps every `data-reveal` element fully visible without JS
- Content-Security-Policy keeps `script-src` strict (`'self'` + the analytics beacon);
  `style-src` allows `'unsafe-inline'` because React/Framer Motion apply inline styles.
  Headers served via [public/_headers](public/_headers)
- CI gates every PR: `astro check`, build, spell check (`cspell`, en-GB), and
  Lighthouse CI — accessibility, best-practices and SEO asserted ≥ 95 (errors);
  performance is a warning, since the interactive, type-led experience ships React +
  Framer Motion (~110 KB gzipped) by design

## Local dev

```sh
npm install
npm run dev      # dev server on :4321
npm run build    # static build to dist/
npm run check    # astro type check
npm run spell    # cspell over src + README
npm run lhci     # lighthouse against dist/
```

## Licence

MIT for the code ([LICENSE](LICENSE)). Site content — text, CV, personal
information — © 2026 David Agugharam.
