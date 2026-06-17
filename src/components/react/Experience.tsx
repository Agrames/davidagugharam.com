import { LazyMotion, m, useReducedMotion } from 'motion/react';

const features = () => import('./motion-features').then((mod) => mod.default);

interface Item {
  name: string;
  meta: string;
  detail?: string;
  highlight?: boolean;
}

export default function Experience({ items }: { items: Item[] }) {
  const reduce = useReducedMotion();
  return (
    <LazyMotion features={features} strict>
    <div className="timeline">
      <span className="tl-line" aria-hidden="true" />
      {items.map((it, i) => (
        <m.div
          key={it.name}
          className={`tl-item${it.highlight ? ' is-highlight' : ''}`}
          data-reveal
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ type: 'spring', stiffness: 120, damping: 20, delay: i * 0.06 }}
        >
          <span className="tl-dot" aria-hidden="true" />
          <m.div
            className="tl-card"
            whileHover={reduce ? undefined : { y: -6 }}
            transition={{ type: 'spring', stiffness: 250, damping: 18 }}
          >
            <div className="tl-head">
              <h3 className="tl-name">
                {it.highlight && <span className="tl-now">Current</span>}
                {it.name}
              </h3>
              <span className="tl-meta mono">{it.meta}</span>
            </div>
            {it.detail && <p className="tl-detail">{it.detail}</p>}
          </m.div>
        </m.div>
      ))}
    </div>
    </LazyMotion>
  );
}
