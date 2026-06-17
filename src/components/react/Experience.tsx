import { LazyMotion, m, useReducedMotion } from 'motion/react';

const features = () => import('./motion-features').then((mod) => mod.default);

interface Item {
  org: string;
  role: string;
  dates: string;
  detail?: string;
}

export default function Experience({ items }: { items: Item[] }) {
  const reduce = useReducedMotion();
  return (
    <LazyMotion features={features} strict>
      <div className="exp-list">
        {items.map((it, i) => (
          <m.div
            key={it.org}
            className="exp-item"
            data-reveal
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ type: 'spring', stiffness: 120, damping: 20, delay: i * 0.06 }}
          >
            <span className="exp-dates">{it.dates}</span>
            <div className="exp-body">
              <h3 className="exp-org">{it.org}</h3>
              <p className="exp-role">{it.role}</p>
              {it.detail && <p className="exp-detail">{it.detail}</p>}
            </div>
          </m.div>
        ))}
      </div>
    </LazyMotion>
  );
}
