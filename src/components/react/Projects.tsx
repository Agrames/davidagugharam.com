import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionStyle,
} from 'motion/react';

interface Project {
  num: number;
  title: string;
  summary: string;
  tags: string[];
  dates: string;
  repo?: string;
  compact?: boolean;
}

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <div className="proj-list">
      {projects.map((p, i) => (
        <ProjectItem key={p.num} p={p} index={i} />
      ))}
    </div>
  );
}

function ProjectItem({ p, index }: { p: Project; index: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);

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

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  const Wrapper = p.repo ? motion.a : motion.div;
  const interactiveProps = p.repo
    ? { href: p.repo, target: '_blank', rel: 'noreferrer' }
    : {};

  const style: MotionStyle = reduce
    ? {}
    : { rotateX, rotateY, transformPerspective: 1000 };

  return (
    <motion.div
      className={`proj${p.compact ? ' proj-compact' : ''}`}
      initial={reduce ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ type: 'spring', stiffness: 110, damping: 20, delay: index * 0.06 }}
      data-reveal
    >
      <Wrapper
        ref={ref as never}
        className="proj-card"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        whileHover={reduce ? undefined : { y: -8 }}
        transition={{ type: 'spring', stiffness: 250, damping: 18 }}
        style={style}
        {...interactiveProps}
      >
        {!reduce && (
          <motion.span
            className="proj-spot"
            aria-hidden="true"
            style={{ ['--gx' as string]: glowX, ['--gy' as string]: glowY }}
          />
        )}
        <span className="proj-top mono">
          <span className="proj-num accent-text">
            {String(p.num).padStart(2, '0')}
          </span>
          <span className="proj-dates">{p.dates}</span>
        </span>
        <h3 className="proj-title">{p.title}</h3>
        <p className="proj-summary">{p.summary}</p>
        <span className="proj-foot mono">
          <span className="proj-tags">{p.tags.join('  /  ')}</span>
          {p.repo && <span className="proj-cta">view code →</span>}
        </span>
      </Wrapper>
    </motion.div>
  );
}
