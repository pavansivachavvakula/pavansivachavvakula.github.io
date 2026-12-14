import { motion, useReducedMotion } from 'framer-motion';

interface CloudShapeProps {
  className?: string;
}

function CumulusShape({ className }: CloudShapeProps) {
  return (
    <svg
      viewBox="0 0 320 130"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M58 108H262C287.405 108 308 87.4051 308 62C308 38.494 290.351 19.1066 267.571 16.3422C258.504 6.29818 245.383 0 230.8 0C213.413 0 198.121 8.95224 189.261 22.4877C178.938 14.0518 165.744 9 151.35 9C119.124 9 93 35.124 93 67.35C93 69.5122 93.1174 71.6467 93.3464 73.7478C86.6789 69.4648 78.7429 67 70.2 67C46.8936 67 28 85.8936 28 109.2C28 108.798 41.4315 108 58 108Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CloudBackdrop() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Upper drifting clouds */}
      <motion.div
        initial={{ x: '-6%' }}
        animate={shouldReduceMotion ? undefined : { x: ['-6%', '6%', '-6%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-6 left-[4%] w-64 text-white/75 drop-shadow-[0_12px_28px_rgba(14,165,233,0.12)] sm:w-80 dark:text-sky-200/[0.06] dark:drop-shadow-none"
      >
        <CumulusShape className="h-auto w-full" />
      </motion.div>

      <motion.div
        initial={{ x: '4%' }}
        animate={shouldReduceMotion ? undefined : { x: ['4%', '-7%', '4%'] }}
        transition={{ duration: 34, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-12 right-[6%] w-72 text-white/65 drop-shadow-[0_12px_28px_rgba(99,102,241,0.1)] sm:w-96 dark:text-indigo-200/[0.06] dark:drop-shadow-none"
      >
        <CumulusShape className="h-auto w-full" />
      </motion.div>

      <motion.div
        initial={{ x: '-3%' }}
        animate={shouldReduceMotion ? undefined : { x: ['-3%', '5%', '-3%'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-[38%] hidden w-56 text-sky-100/80 lg:block dark:text-sky-300/[0.04]"
      >
        <CumulusShape className="h-auto w-full" />
      </motion.div>

      {/* Soft horizon cloud ridge */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-14 w-full text-[#f8fbff] sm:h-20 dark:text-[#0f172a]"
      >
        <path
          d="M0,92 C110,40 220,40 330,82 C420,24 560,22 660,78 C770,32 900,34 1010,80 C1120,26 1280,28 1440,86 L1440,120 L0,120 Z"
          fill="currentColor"
          opacity="0.65"
        />
        <path
          d="M0,104 C160,54 280,62 410,96 C540,46 700,52 840,94 C980,48 1160,52 1320,96 C1370,84 1410,86 1440,94 L1440,120 L0,120 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
