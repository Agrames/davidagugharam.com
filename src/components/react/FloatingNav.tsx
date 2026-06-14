import { useEffect, useState } from 'react';
import { AnimatePresence, LazyMotion, m, useReducedMotion } from 'motion/react';

const features = () => import('./motion-features').then((mod) => mod.default);

// order matches the on-page scroll order so the active indicator tracks correctly
const LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function FloatingNav() {
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');
  const [hovered, setHovered] = useState<string | null>(null);
  const [brandHover, setBrandHover] = useState(false);
  const NAME = 'David Agugharam';

  // Drives the glass state + active section. Section offsets are measured once
  // (and on resize / after fonts settle) and cached, so the scroll handler does
  // zero layout reads per frame — it's rAF-throttled and just compares numbers.
  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1));
    let tops: { id: string; top: number }[] = [];
    let ticking = false;

    const measure = () => {
      tops = ids
        .map((id) => {
          const el = document.getElementById(id);
          return el ? { id, top: el.getBoundingClientRect().top + window.scrollY } : null;
        })
        .filter((t): t is { id: string; top: number } => t !== null);
    };

    const update = () => {
      ticking = false;
      setScrolled(window.scrollY > 16);
      const refY = window.scrollY + window.innerHeight * 0.4;
      let current = '';
      for (const t of tops) if (t.top <= refY) current = `#${t.id}`;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom && tops.length) current = `#${tops[tops.length - 1].id}`;
      setActive(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const onResize = () => {
      measure();
      update();
    };

    measure();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    // re-measure once fonts/layout have settled
    const settle = window.setTimeout(onResize, 600);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.clearTimeout(settle);
    };
  }, []);

  // the glass pill rests on the hovered link, or the active section
  const pillOn = hovered ?? active;

  return (
    <LazyMotion features={features} strict>
    <m.div
      className="fn-wrap"
      initial={reduce ? false : { y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 240, damping: 24, delay: 0.15 }}
    >
      <nav className={`fn${scrolled ? ' is-scrolled' : ''}`} aria-label="Primary">
        <a
          href="#top"
          className="fn-brand"
          aria-label="David Agugharam, back to top"
          onMouseEnter={() => setBrandHover(true)}
          onMouseLeave={() => setBrandHover(false)}
        >
          {NAME.split('').map((ch, i) => (
            <m.span
              key={i}
              aria-hidden="true"
              style={{ whiteSpace: 'pre' }}
              animate={{ color: brandHover ? '#e0a458' : '#f0eee9' }}
              transition={{ duration: 0.18, delay: brandHover && !reduce ? i * 0.025 : 0 }}
            >
              {ch}
            </m.span>
          ))}
        </a>

        <div className="fn-links" onMouseLeave={() => setHovered(null)}>
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`fn-link${active === l.href ? ' is-active' : ''}`}
              onMouseEnter={() => setHovered(l.href)}
            >
              {pillOn === l.href && (
                <m.span
                  className="fn-pill"
                  layoutId="fn-pill"
                  aria-hidden="true"
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 380, damping: 32 }
                  }
                />
              )}
              <span className="fn-link-label">{l.label}</span>
            </a>
          ))}
        </div>

        <div className="fn-actions">
          <a href="/cv.pdf" className="fn-cv">
            CV
          </a>
          <button
            type="button"
            className="fn-burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={open ? 'open' : ''} />
            <span className={open ? 'open' : ''} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            className="fn-menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          >
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a href="/cv.pdf" className="fn-menu-cv" onClick={() => setOpen(false)}>
              Download CV
            </a>
          </m.div>
        )}
      </AnimatePresence>
    </m.div>
    </LazyMotion>
  );
}
