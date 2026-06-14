import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const PHRASES = [
  'Building scalable software.',
  'Interested in AI and machine learning.',
  'Turning ideas into products.',
  'Networking enthusiast.',
  'Open to placement opportunities.',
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
    <p className="rotating">
      {/* one concise, static line for assistive tech — the visual cycles */}
      <span className="sr-only">
        Building scalable software, interested in AI and machine learning, open to
        placement opportunities.
      </span>
      <span className="rotating-stage" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={i}
            className="rotating-text accent-text"
            initial={reduce ? false : { y: '0.7em', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: '-0.7em', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          >
            {PHRASES[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  );
}
