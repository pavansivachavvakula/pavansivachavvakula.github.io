import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const MASCOT_QUIPS = [
  'Nimbus online — Cloud & AI ready!',
  'Moving eyes track your cursor.',
  'Click any prompt in Ask Pavan’s AI!',
  "LPU '29 • Open to Internships",
] as const;

interface NimbusHeroMascotProps {
  isThinking?: boolean;
}

export function NimbusHeroMascot({ isThinking = false }: NimbusHeroMascotProps) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLButtonElement | null>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [quipIndex, setQuipIndex] = useState(0);
  const [showQuip, setShowQuip] = useState(true);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handleMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const distance = Math.min(1, Math.hypot(dx, dy) / 280);
      setEyeOffset({
        x: Math.cos(angle) * 4.5 * distance,
        y: Math.sin(angle) * 3.2 * distance,
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [shouldReduceMotion]);

  const handleBoop = () => {
    setShowQuip(true);
    setQuipIndex((prev) => (prev + 1) % MASCOT_QUIPS.length);
  };

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Speech Bubble */}
      <AnimatePresence mode="wait">
        {showQuip && (
          <motion.div
            key={quipIndex}
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="mb-2 rounded-full border border-sky-200 bg-white/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-slate-700 shadow-sm dark:border-sky-400/30 dark:bg-slate-800/95 dark:text-sky-100"
          >
            {isThinking ? 'Synthesizing answer...' : MASCOT_QUIPS[quipIndex]}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        ref={containerRef}
        type="button"
        onClick={handleBoop}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.05, y: -3 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, -7, 0],
              }
        }
        transition={{
          y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
        }}
        aria-label="Nimbus Cloud AI Mascot — click to cycle status message"
        className="group relative cursor-pointer rounded-3xl p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <svg
          viewBox="0 0 220 165"
          className="h-32 w-44 drop-shadow-[0_14px_24px_rgba(14,165,233,0.22)] sm:h-36 sm:w-48 dark:drop-shadow-[0_14px_28px_rgba(56,189,248,0.24)]"
          role="img"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="nimbusBody" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="68%" stopColor="#e8f3ff" />
              <stop offset="100%" stopColor="#cfe5ff" />
            </linearGradient>
            <linearGradient id="nimbusVisor" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
            <linearGradient id="nimbusRing" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#6366f1" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.55" />
            </linearGradient>
          </defs>

          {/* Subtle orbital halo */}
          <ellipse
            cx="110"
            cy="104"
            rx="94"
            ry="22"
            fill="none"
            stroke="url(#nimbusRing)"
            strokeWidth="1.75"
            strokeDasharray="6 6"
          />

          {/* Orbiting cloud-AI node sparks */}
          <motion.circle
            cx="28"
            cy="95"
            r="4.5"
            fill="#38bdf8"
            animate={shouldReduceMotion ? undefined : { opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
          <motion.circle
            cx="192"
            cy="106"
            r="4.5"
            fill="#818cf8"
            animate={shouldReduceMotion ? undefined : { opacity: [1, 0.45, 1] }}
            transition={{ duration: 2.6, repeat: Infinity }}
          />

          {/* Neural antenna */}
          <line
            x1="110"
            y1="36"
            x2="110"
            y2="16"
            stroke="#38bdf8"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <motion.circle
            cx="110"
            cy="13"
            r={isThinking ? 7 : 5.5}
            fill={isThinking ? '#10b981' : '#38bdf8'}
            animate={
              shouldReduceMotion
                ? undefined
                : { scale: isThinking ? [1, 1.3, 1] : [1, 1.15, 1] }
            }
            transition={{ duration: isThinking ? 0.7 : 2, repeat: Infinity }}
          />

          {/* Fluffy cumulus cloud body */}
          <path
            d="M52 128H168C186.225 128 201 113.225 201 95C201 78.64 189.091 65.063 173.467 62.453C167.445 45.291 151.106 33 131.9 33C118.234 33 106.02 39.216 97.943 48.972C92.548 45.814 86.271 44 79.57 44C59.373 44 43 60.373 43 80.57C43 82.067 43.09 83.543 43.265 84.994C32.288 88.248 24.3 98.404 24.3 110.42C24.3 120.129 36.7 128 52 128Z"
            fill="url(#nimbusBody)"
            stroke="#bae6fd"
            strokeWidth="2"
          />

          {/* Cute side cloud puffs / arms */}
          <circle cx="38" cy="108" r="10" fill="#e0f2fe" stroke="#bae6fd" strokeWidth="1.5" />
          <circle cx="182" cy="108" r="10" fill="#e0f2fe" stroke="#bae6fd" strokeWidth="1.5" />

          {/* AI Visor face */}
          <rect
            x="68"
            y="72"
            width="84"
            height="40"
            rx="18"
            fill="url(#nimbusVisor)"
            stroke="#38bdf8"
            strokeWidth="1.8"
          />

          {/* Cursor-tracking animated eyes */}
          <g transform={`translate(${eyeOffset.x}, ${eyeOffset.y})`}>
            <motion.rect
              x="85"
              y="84"
              width="12"
              height="14"
              rx="6"
              fill={isThinking ? '#34d399' : '#38bdf8'}
              animate={
                shouldReduceMotion
                  ? undefined
                  : { scaleY: [1, 1, 0.14, 1, 1] }
              }
              transition={{
                duration: 4.5,
                repeat: Infinity,
                times: [0, 0.46, 0.5, 0.54, 1],
              }}
              style={{ transformOrigin: '91px 91px' }}
            />
            <motion.rect
              x="123"
              y="84"
              width="12"
              height="14"
              rx="6"
              fill={isThinking ? '#34d399' : '#818cf8'}
              animate={
                shouldReduceMotion
                  ? undefined
                  : { scaleY: [1, 1, 0.14, 1, 1] }
              }
              transition={{
                duration: 4.5,
                repeat: Infinity,
                times: [0, 0.46, 0.5, 0.54, 1],
              }}
              style={{ transformOrigin: '129px 91px' }}
            />
          </g>

          {/* Subtle friendly smile arc */}
          <path
            d="M103 102 Q110 107 117 102"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Ground shadow */}
          <ellipse
            cx="110"
            cy="149"
            rx="46"
            ry="6"
            fill="rgba(14, 165, 233, 0.16)"
          />
        </svg>
      </motion.button>
    </div>
  );
}

export function LabSpriteMascot() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      animate={shouldReduceMotion ? undefined : { y: [0, -5, 0], rotate: [-1, 1, -1] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
      className="hidden shrink-0 sm:block"
    >
      <svg viewBox="0 0 110 90" className="h-16 w-20 drop-shadow-md">
        <path
          d="M24 68H86C94.8366 68 102 60.8366 102 52C102 44.13 96.316 37.588 88.83 36.25C85.62 27.916 77.535 22 68.05 22C61.07 22 54.84 25.21 50.76 30.23C47.71 28.48 44.17 27.48 40.4 27.48C29.133 27.48 20 36.613 20 47.88C20 48.62 20.04 49.35 20.12 50.07C14.12 52.08 9.8 57.74 9.8 64.4C9.8 66.52 15.8 68 24 68Z"
          fill="#ffffff"
          stroke="#7dd3fc"
          strokeWidth="2"
        />
        <rect x="38" y="40" width="38" height="19" rx="9.5" fill="#0f172a" />
        <circle cx="49" cy="49.5" r="3.2" fill="#34d399" />
        <circle cx="65" cy="49.5" r="3.2" fill="#38bdf8" />
        {/* Tiny cloud-rocket spark */}
        <path
          d="M55 12 L59 20 L51 20 Z"
          fill="#6366f1"
        />
      </svg>
    </motion.div>
  );
}

export function CourierCloudMascot() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
      transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
      className="hidden shrink-0 sm:block"
    >
      <svg viewBox="0 0 116 88" className="h-16 w-20 drop-shadow-md">
        <path
          d="M24 66H84C92.8366 66 100 58.8366 100 50C100 42.13 94.316 35.588 86.83 34.25C83.62 25.916 75.535 20 66.05 20C59.07 20 52.84 23.21 48.76 28.23C45.71 26.48 42.17 25.48 38.4 25.48C27.133 27.48 18 36.613 18 47.88C18 48.62 18.04 49.35 18.12 50.07C12.12 52.08 7.8 57.74 7.8 64.4C7.8 65.52 14.8 66 24 66Z"
          fill="#ffffff"
          stroke="#a5b4fc"
          strokeWidth="2"
        />
        <rect x="36" y="38" width="38" height="19" rx="9.5" fill="#0f172a" />
        <circle cx="47" cy="47.5" r="3" fill="#38bdf8" />
        <circle cx="63" cy="47.5" r="3" fill="#a5b4fc" />
        {/* Tiny paper plane */}
        <path
          d="M86 14 L110 22 L95 27 L91 34 Z"
          fill="#38bdf8"
          stroke="#0284c7"
          strokeWidth="1.2"
        />
      </svg>
    </motion.div>
  );
}
