import { LazyMotion, m, useReducedMotion } from 'motion/react';

const features = () => import('./motion-features').then((mod) => mod.default);

interface Cert {
  name: string;
  meta: string;
}

export default function Certifications({ certs }: { certs: Cert[] }) {
  const reduce = useReducedMotion();
  return (
    <LazyMotion features={features} strict>
    <div className="cert-grid">
      {certs.map((c, i) => (
        <m.div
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
        </m.div>
      ))}
    </div>
    </LazyMotion>
  );
}
