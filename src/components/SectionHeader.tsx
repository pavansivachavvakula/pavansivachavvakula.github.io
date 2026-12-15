import { motion, useReducedMotion } from 'motion/react';
import { EASE_OUT } from '../motion/tokens';

interface SectionHeaderProps {
  index: string;
  title: string;
}

export function SectionHeader({ index, title }: SectionHeaderProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: reduce ? 0.2 : 0.22, ease: EASE_OUT }}
      className="col-span-4 md:col-span-3"
    >
      <p className="type-index mb-3">{index}</p>
      <h2 className="type-editorial text-4xl text-[#F5F5F2] sm:text-5xl">
        {title}
      </h2>
    </motion.div>
  );
}
