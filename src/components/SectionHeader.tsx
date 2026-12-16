import { motion, useReducedMotion } from 'motion/react';

const EXPO_EASE = [0.19, 1, 0.22, 1] as const;

interface SectionHeaderProps {
  title: string;
  japanese?: string;
}

export function SectionHeader({ title, japanese }: SectionHeaderProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: reduce ? 0.3 : 0.72, ease: EXPO_EASE }}
      className="lg:col-span-3"
    >
      <h2
        className="text-3xl font-bold tracking-tight text-[#F4EFE6] sm:text-4xl"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {title}
      </h2>

      {japanese && (
        <div className="mt-2.5 flex items-center gap-2.5">
          <span aria-hidden="true" className="h-px w-5 bg-[#D6453A]" />
          <span
            className="text-xs tracking-[0.28em] text-[#F7D4DE]/75"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {japanese}
          </span>
        </div>
      )}
    </motion.div>
  );
}
