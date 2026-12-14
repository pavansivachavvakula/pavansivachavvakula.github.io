import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  aside?: ReactNode;
}

export function SectionHeader({ eyebrow, title, aside }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.4 }}
      className="mb-8 flex items-end justify-between gap-4"
    >
      <div>
        <p className="mb-1.5 font-mono text-xs font-semibold tracking-widest text-sky-600 uppercase dark:text-sky-400">
          {eyebrow}
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
          {title}
        </h2>
      </div>
      {aside}
    </motion.div>
  );
}
