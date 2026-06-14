import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // scrollspy — highlight the section currently in view
  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  // the glass pill rests on the hovered link, or the active section
  const pillOn = hovered ?? active;

  return (
    <motion.div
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
            <motion.span
              key={i}
              aria-hidden="true"
              style={{ whiteSpace: 'pre' }}
              animate={{ color: brandHover ? '#e0a458' : '#f0eee9' }}
              transition={{ duration: 0.18, delay: brandHover && !reduce ? i * 0.025 : 0 }}
            >
              {ch}
            </motion.span>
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
                <motion.span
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
          <motion.div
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
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
