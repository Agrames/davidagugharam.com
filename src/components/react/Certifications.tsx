import { useRef } from 'react';
import { LazyMotion, m, useMotionValue, useReducedMotion } from 'motion/react';

const features = () => import('./motion-features').then((mod) => mod.default);

interface Cert {
  name: string;
  meta: string;
}

export default function Certifications({ certs }: { certs: Cert[] }) {
  return (
    <LazyMotion features={features} strict>
      <div className="cert-grid">
        {certs.map((c, i) => (
          <CertCell key={c.name} c={c} index={i} />
        ))}
      </div>
    </LazyMotion>
  );
}

function CertCell({ c, index }: { c: Cert; index: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const gx = useMotionValue('50%');
  const gy = useMotionValue('50%');

  const onEnter = () => {
    if (!reduce && ref.current) rectRef.current = ref.current.getBoundingClientRect();
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = rectRef.current;
    if (reduce || !r) return;
    gx.set(`${((e.clientX - r.left) / r.width) * 100}%`);
    gy.set(`${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <m.div
      ref={ref}
      className="cert-cell"
      data-reveal
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ type: 'spring', stiffness: 130, damping: 20, delay: index * 0.05 }}
      onPointerEnter={onEnter}
      onPointerMove={onMove}
    >
      {!reduce && (
        <m.span
          className="cert-spot"
          aria-hidden="true"
          style={{ ['--gx' as string]: gx, ['--gy' as string]: gy }}
        />
      )}
      <span className="cert-index mono">{String(index + 1).padStart(2, '0')}</span>
      <h3 className="cert-name">{c.name}</h3>
      <span className="cert-date mono">{c.meta}</span>
    </m.div>
  );
}
