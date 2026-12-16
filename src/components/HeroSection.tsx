import { useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const SMOOTH_EASE = [0.16, 1, 0.3, 1] as const;

const DRIFTING_PETALS = [
  { left: '16%', top: '28%', duration: '11s', delay: '0s', size: 10 },
  { left: '34%', top: '18%', duration: '13s', delay: '-4s', size: 8 },
  { left: '63%', top: '22%', duration: '12s', delay: '-2s', size: 9 },
  { left: '78%', top: '32%', duration: '14s', delay: '-6s', size: 11 },
  { left: '46%', top: '14%', duration: '10s', delay: '-7s', size: 8 },
];

export function HeroSection() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);
  const reduce = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profile.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="hero"
      className="yozakura-sky-bg relative flex min-h-[calc(100svh-61px)] flex-col justify-between overflow-hidden"
    >
      {/* Overhanging moonlit sakura branches easing in from corners */}
      <motion.img
        src={`${import.meta.env.BASE_URL}assets/plates/sakura-left.png`}
        alt=""
        aria-hidden="true"
        initial={{
          opacity: 0,
          x: reduce ? 0 : -18,
          y: reduce ? 0 : -8,
          scale: reduce ? 1 : 0.98,
        }}
        animate={{ opacity: 0.95, x: 0, y: 0, scale: 1 }}
        transition={{
          duration: reduce ? 0.3 : 0.68,
          delay: reduce ? 0 : 0.12,
          ease: SMOOTH_EASE,
        }}
        className="pointer-events-none absolute top-0 left-0 z-10 w-[72vw] max-w-[760px] object-contain object-top-left sm:w-[54vw]"
      />
      <motion.img
        src={`${import.meta.env.BASE_URL}assets/plates/sakura-right.png`}
        alt=""
        aria-hidden="true"
        initial={{
          opacity: 0,
          x: reduce ? 0 : 18,
          y: reduce ? 0 : -8,
          scale: reduce ? 1 : 0.98,
        }}
        animate={{ opacity: 0.95, x: 0, y: 0, scale: 1 }}
        transition={{
          duration: reduce ? 0.3 : 0.68,
          delay: reduce ? 0 : 0.12,
          ease: SMOOTH_EASE,
        }}
        className="pointer-events-none absolute top-0 right-0 z-10 w-[68vw] max-w-[740px] object-contain object-top-right sm:w-[52vw]"
      />

      {/* Gentle drifting sakura petals */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: reduce ? 0 : 0.4 }}
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        {DRIFTING_PETALS.map((petal, idx) => (
          <svg
            key={idx}
            viewBox="0 0 16 12"
            width={petal.size}
            height={Math.round(petal.size * 0.75)}
            style={
              {
                left: petal.left,
                top: petal.top,
                '--petal-duration': petal.duration,
                '--petal-delay': petal.delay,
              } as CSSProperties
            }
            className="sakura-petal absolute text-[#F7D4DE]"
          >
            <path
              d="M8 1C4.5 1 1.5 3.4 1 6.5C3.5 9.8 8 11 15 6.8C13 3.2 10.6 1 8 1Z"
              fill="currentColor"
            />
          </svg>
        ))}
      </motion.div>

      {/* Centered portrait plate rising smoothly */}
      <motion.div
        initial={{
          opacity: 0,
          y: reduce ? 0 : 22,
          scale: reduce ? 1 : 0.985,
        }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: reduce ? 0.3 : 0.72,
          delay: reduce ? 0 : 0.22,
          ease: SMOOTH_EASE,
        }}
        className="pointer-events-none relative z-20 mx-auto mt-10 flex h-[54svh] items-end justify-center sm:mt-8 sm:h-[68svh] lg:absolute lg:inset-x-0 lg:bottom-11 lg:mt-0 lg:h-[78svh]"
      >
        <img
          src={`${import.meta.env.BASE_URL}assets/plates/portrait-plate.png`}
          alt={profile.name}
          className="h-full w-auto max-w-none object-contain object-bottom [mask-image:linear-gradient(to_bottom,#000_82%,transparent_100%)]"
        />
      </motion.div>

      {/* Bottom dark gradient scrim for crisp flanking text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-11 z-20 hidden h-44 bg-gradient-to-t from-[#09101E] via-[#09101E]/75 to-transparent lg:block"
      />

      {/* Spacer for desktop alignment */}
      <div className="hidden lg:block lg:flex-1" />

      {/* Flanking left & right hero typography & controls */}
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduce ? 0.3 : 0.62,
          delay: reduce ? 0 : 0.36,
          ease: SMOOTH_EASE,
        }}
        className="relative z-30 mx-auto w-full max-w-7xl px-5 pb-6 sm:px-8 lg:px-12 lg:pb-8"
      >
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1
              className="font-bold tracking-tight text-[#F4EFE6]"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 3.6vw, 3.05rem)',
                lineHeight: 1.08,
              }}
            >
              Chavvakula
              <br />
              Pavan Siva Satya Sai
            </h1>
            <p className="mt-2.5 text-base font-medium text-[#A8B2C2] sm:text-lg">
              {profile.focusAreas[0]} &amp; {profile.focusAreas[1]}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3.5 lg:col-span-4 lg:col-start-9 lg:items-end lg:text-right">
            <p className="font-mono text-xs tracking-wide text-[#A8B2C2] sm:text-sm">
              LPU &apos;29 · {profile.location}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#focus"
                className="yozakura-btn-primary inline-flex items-center px-5 py-2.5 text-sm font-semibold"
              >
                Read Profile
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="yozakura-btn-secondary inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#F7D4DE]" aria-hidden="true" />
                    <span>Copied Email!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#A8B2C2]" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom 1px vermilion rule + peek strip */}
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduce ? 0.25 : 0.5,
          delay: reduce ? 0 : 0.48,
          ease: SMOOTH_EASE,
        }}
        className="relative z-30 border-t border-[#D6453A]/75 bg-[#070C17]/90"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-3 text-xs text-[#A8B2C2] sm:px-8 lg:px-12">
          <span>Focus · Cloud Computing &amp; AI · Active Lab</span>
          <span className="font-mono text-[11px] text-[#7C8698]">
            Python · C · C++ · PostgreSQL · MySQL · MongoDB
          </span>
        </div>
      </motion.div>
    </section>
  );
}
