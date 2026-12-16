import { motion, useReducedMotion } from 'motion/react';
import { EASE_OUT } from '../motion/tokens';

interface SectionHeaderProps {
  title: string;
}

export function SectionHeader({ title }: SectionHeaderProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: reduce ? 0.2 : 0.22, ease: EASE_OUT }}
      className="lg:col-span-3"
    >
      <h2
        className="text-3xl font-bold tracking-tight text-[#F4EFE6] sm:text-4xl"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {title}
      </h2>
    </motion.div>
  );
}
