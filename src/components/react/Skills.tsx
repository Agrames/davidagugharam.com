import { motion, useReducedMotion } from 'motion/react';

interface SkillGroup {
  group: string;
  items: string;
}

export default function Skills({ groups }: { groups: SkillGroup[] }) {
  const reduce = useReducedMotion();
  return (
    <div className="skills">
      {groups.map((g, gi) => (
        <motion.div
          key={g.group}
          className="skill-row"
          data-reveal
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ type: 'spring', stiffness: 120, damping: 20, delay: gi * 0.05 }}
        >
          <h3 className="skill-label">{g.group}</h3>
          <ul className="skill-chips">
            {g.items.split(', ').map((s) => (
              <motion.li
                key={s}
                className="chip"
                whileHover={reduce ? undefined : { y: -3 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              >
                {s}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  );
}
