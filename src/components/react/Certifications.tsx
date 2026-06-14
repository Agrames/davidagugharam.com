import { motion, useReducedMotion } from 'motion/react';

interface Cert {
  name: string;
  meta: string;
}

export default function Certifications({ certs }: { certs: Cert[] }) {
  const reduce = useReducedMotion();
  return (
    <div className="cert-grid">
      {certs.map((c, i) => (
        <motion.div
          key={c.name}
          className="cert-card"
          data-reveal
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ type: 'spring', stiffness: 130, damping: 20, delay: i * 0.05 }}
          whileHover={reduce ? undefined : { y: -6 }}
        >
          <span className="cert-mark" aria-hidden="true" />
          <h3 className="cert-name">{c.name}</h3>
          <span className="cert-date mono">{c.meta}</span>
        </motion.div>
      ))}
    </div>
  );
}
