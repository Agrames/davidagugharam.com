# Design spec

Technical reference for davidagugharam.com — a single-page portfolio built as an
Astro static shell with React + Framer Motion islands for the interactive,
premium UI. Everything below is enforced, not aspirational.

## Design tokens

Defined in [src/styles/tokens.css](../src/styles/tokens.css).

```
--bg          #0d0f10   deep ink page background
--bg-2        #121517   card gradient floor
--surface     #15181a   raised surface
--surface-2   #1b1f22   chip / hover surface
--text        #f0eee9   near-white
--text-dim    #a6a199   secondary text, mono meta
--accent      #e0a458   amber — links, eyebrows, accents, focus
--accent-2    #e8826b   coral — second stop of the accent gradient
--line        #24282b   hairline; --line-strong #34393d   borders
--glass-bg / --glass-border / --glass-highlight   floating-nav glass
```

Near-monochrome, Vercel-inspired: white/grey on near-black, 1px hairline borders,
subtle neutral glows. Amber (`--accent`) is used sparingly — link hover, the
active-nav indicator, the highlighted current-degree dot — never on the headline,
buttons or card fills. The primary CTA and CV button are solid white pills with
dark text. The hero ambient glow is a faint near-white whisper, not a wash.

Typography — distinctive display + clean sans (no mono):

- **Clash Display** (Fontshare, self-hosted in `public/fonts/`) for all display
  headings, the nav brand and the footer email — bold, modern, branded.
- **Geist** (Fontsource) for body and *all* UI labels (subline, eyebrows, dates,
  tags, chips) via the `--font-label` token. Eyebrows are uppercase, letter-spaced
  grey Geist.

`font-display: swap`. Display type clamps up to ~72px (sized so the hero fits a
single viewport on phones without clipping — the hero uses `align-items: safe
center`). CTAs and chips are pill-shaped; cards use 16–24px radii on subtle
surface gradients with 1px borders. All text holds WCAG AA contrast (grey labels
≥ 5.3:1 on the background).

## Page order

Hero (eyebrow · Clash headline with gradient accent · rotating text · mono
subline · two pill CTAs) → Projects → Certifications → Skills → Education &
Experience → Contact footer. A floating glass nav sits above everything.

## Motion — React + Framer Motion islands

The static shell is server-rendered by Astro; only the interactive pieces
hydrate. Every animation honours `prefers-reduced-motion` via Framer Motion's
`useReducedMotion`, and a `<noscript>` rule keeps every `[data-reveal]` element
fully visible if JS never runs.

1. **Floating glass nav** (`FloatingNav.tsx`, `client:load`) — a compact detached
   pill with Apple-style glass (translucent + `backdrop-filter` blur + soft border
   + inset highlight; `-webkit-` prefixed for iOS/iPadOS). A frosted **glass pill
   slides between menu items** on hover and rests on the active section (Framer
   shared-layout `layoutId`). Deepens its glass on scroll; collapses to a glass
   dropdown menu on mobile. CV button is a white pill.
2. **Rotating hero text** (`RotatingText.tsx`, `client:load`) — cycles seven
   statements with a spring slide/fade (`AnimatePresence`). A concise static
   line is exposed to assistive tech; the visual is `aria-hidden`.
3. **Project showcase** (`Projects.tsx`, `client:visible`) — cards reveal on
   scroll (spring), lift on hover, tilt toward the pointer (motion-value spring
   on `rotateX/rotateY`), and reveal a cursor-following glow.
4. **Experience timeline** (`Experience.tsx`) — rail + dots, cards lift on
   hover; the current course is highlighted with an accent dot + glow.
5. **Certifications / Skills** (`Certifications.tsx`, `Skills.tsx`) — staggered
   spring reveals; cards lift on hover; skills render as hover-springy chips.

## Quality floor

- WCAG AA contrast; visible 2px accent focus rings; skip link first in DOM;
  semantic landmarks; one `h1`; touch targets ≥ 44px; `touch-action:
  manipulation` (no 300ms tap delay); micro-interactions ≤ 300ms;
  reduced-motion honoured.
- Lighthouse: accessibility, best-practices and SEO ≥ 95 (CI errors).
  Performance is a CI warning — the interactive experience ships React + Framer
  Motion (~110 KB gzipped) by design.
- `script-src` stays strict (`'self'` + analytics beacon); `style-src` allows
  `'unsafe-inline'` for React/Framer inline styles. No third-party requests
  except the Cloudflare analytics beacon. No contact form, no localStorage.
