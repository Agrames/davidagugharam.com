# davidagugharam.com

Personal portfolio of David Agugharam — software engineering student building secure,
reliable software systems. Built and deployed from scratch: the site itself is the
first deployed project it showcases, with a live URL, CI quality gates, and strict
security headers.

**Live:** <https://davidagugharam.com>

## Stack

- [Astro](https://astro.build) — static output, near-zero JS (the whole site ships
  under 1 KB of JavaScript; the cinematic motion is CSS scroll-driven)
- Vanilla CSS with design tokens in [src/styles/tokens.css](src/styles/tokens.css) —
  no frameworks, deliberately; token discipline is clearer in raw CSS at this size
- TypeScript for the two small script islands (terminal line typing, scroll reveals)
- Self-hosted fonts via Fontsource (Fraunces, Geist, IBM Plex Mono) — no CDN requests
- Cloudflare Pages — push to `main` deploys production; PRs get preview URLs

## Architecture notes

- Design tokens, page order, motion rules, and the quality floor are documented
  in [docs/DESIGN.md](docs/DESIGN.md)
- Projects are an Astro content collection (`src/content/projects/`), one markdown
  file per project
- All motion (hero terminal typing, scroll reveals, the cinematic hero scrub, pinned
  section eyebrows) respects `prefers-reduced-motion` and degrades to a fully visible
  static page without JavaScript
- Content-Security-Policy carries no `unsafe-inline`: all CSS/JS is forced into
  external files (`build.inlineStylesheets: 'never'`, `assetsInlineLimit: 0`), headers
  served via [public/_headers](public/_headers)
- CI gates every PR: `astro check`, build, spell check (`cspell`, en-GB), and
  Lighthouse CI — accessibility, best-practices and SEO asserted ≥ 95 (errors);
  performance is a warning, since the design favours an immersive, type-led
  experience over a perfect performance score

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
