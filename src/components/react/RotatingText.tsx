import { useEffect, useState } from 'react';
import { AnimatePresence, LazyMotion, m, useReducedMotion } from 'motion/react';

const features = () => import('./motion-features').then((mod) => mod.default);

const PHRASES = [
  'Building scalable software.',
  'Interested in AI and machine learning.',
  'Turning ideas into products.',
  'Networking enthusiast.',
  'Loves solving complex problems.',
  'Always learning new technologies.',
  'Enjoys analysing systems and workflows.',
];

export default function RotatingText() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((p) => (p + 1) % PHRASES.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <LazyMotion features={features} strict>
    <p className="rotating">
      {/* one concise, static line for assistive tech — the visual cycles */}
      <span className="sr-only">
        Building scalable software; interested in AI and machine learning; always
        learning new technologies.
      </span>
      <span className="rotating-stage" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={i}
            className="rotating-text accent-text"
            initial={reduce ? false : { y: '0.7em', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: '-0.7em', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          >
            {PHRASES[i]}
          </m.span>
        </AnimatePresence>
      </span>
    </p>
    </LazyMotion>
  );
}
