import { useRef, useState } from 'react';
import {
  LazyMotion,
  m,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionStyle,
} from 'motion/react';

const features = () => import('./motion-features').then((mod) => mod.default);

interface Project {
  num: number;
  title: string;
  summary: string;
  tags: string[];
  dates: string;
  repo?: string;
  demo?: string;
  compact?: boolean;
}

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <LazyMotion features={features} strict>
      <div className="proj-list">
        {projects.map((p, i) => (
          <ProjectItem key={p.num} p={p} index={i} />
        ))}
      </div>
    </LazyMotion>
  );
}

function ProjectItem({ p, index }: { p: Project; index: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const [open, setOpen] = useState(false);

  // pointer-driven tilt for depth
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [4, -4]), {
    stiffness: 150,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-5, 5]), {
    stiffness: 150,
    damping: 18,
  });
  const glowX = useTransform(mx, [0, 1], ['0%', '100%']);
  const glowY = useTransform(my, [0, 1], ['0%', '100%']);

  const onEnter = () => {
    if (!reduce && ref.current) rectRef.current = ref.current.getBoundingClientRect();
  };
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = rectRef.current;
    if (reduce || !r) return;
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    rectRef.current = null;
    mx.set(0.5);
    my.set(0.5);
  };

  // a live demo takes the card's click; otherwise fall back to the repo
  const href = p.demo ?? p.repo;
  const isLink = !!href;
  const Wrapper = isLink ? m.a : m.div;
  const toggle = () => setOpen((o) => !o);
  // links navigate; non-link cards become a tap/keyboard disclosure so the
  // reveal works on touch (iPad/iPhone) and for keyboard users, not just hover
  const interactiveProps = isLink
    ? { href, target: '_blank', rel: 'noreferrer' }
    : {
        role: 'button',
        tabIndex: 0,
        'aria-expanded': open,
        onClick: toggle,
        onKeyDown: (e: React.KeyboardEvent) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
          }
        },
      };

  const style: MotionStyle = reduce
    ? {}
    : { rotateX, rotateY, transformPerspective: 1000 };

  return (
    <m.div
      className={`proj${p.compact ? ' proj-compact' : ''}`}
      initial={reduce ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ type: 'spring', stiffness: 110, damping: 20, delay: index * 0.06 }}
      data-reveal
    >
      <Wrapper
        ref={ref as never}
        className={`proj-card${open ? ' is-open' : ''}`}
        onPointerEnter={onEnter}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        whileHover={reduce ? undefined : { y: -8 }}
        transition={{ type: 'spring', stiffness: 250, damping: 18 }}
        style={style}
        {...interactiveProps}
      >
        {!reduce && (
          <m.span
            className="proj-spot"
            aria-hidden="true"
            style={{ ['--gx' as string]: glowX, ['--gy' as string]: glowY }}
          />
        )}
        <span className="proj-top mono">
          <span className="proj-num">{String(p.num).padStart(2, '0')}</span>
          <span className="proj-dates">{p.dates}</span>
        </span>
        <span className="proj-toggle" aria-hidden="true" />
        <h3 className="proj-title">{p.title}</h3>
        <div className="proj-reveal">
          <div className="proj-reveal-inner">
            <p className="proj-summary">{p.summary}</p>
            <p className="proj-foot mono">
              <span className="proj-tags">{p.tags.join('  /  ')}</span>
              {href && (
                <span className="proj-cta">{p.demo ? 'live demo →' : 'view code →'}</span>
              )}
            </p>
          </div>
        </div>
      </Wrapper>
    </m.div>
  );
}
