import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';
import { EASE_OUT } from '../motion/tokens';

export function HeroSection() {
  const { profile } = portfolioData;
  const reduce = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100svh-57px)] flex-col justify-end overflow-hidden border-b border-white/12 bg-black"
    >
      {/* Beat 1: Behind-head glow and monumental display title */}
      <motion.div
        initial={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduce ? 0.2 : 0.26, ease: EASE_OUT }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
      >
        <div className="hero-head-halo absolute top-[6%] left-1/2 h-[360px] w-[360px] -translate-x-1/2 sm:h-[520px] sm:w-[520px] lg:h-[620px] lg:w-[620px]" />

        <div className="mx-auto max-w-[1400px] px-4 pt-[7svh] sm:px-8 sm:pt-[6svh] lg:px-12">
          <div className="grid grid-cols-4 md:grid-cols-12">
            <div className="col-span-4 text-center md:col-span-12">
              <p className="type-monument hero-title-glow select-none text-[clamp(3.75rem,16.5vw,13.75rem)] text-[#F5F5F2]/92">
                {profile.monumentFirst}
              </p>
              <p className="type-monument hero-title-glow select-none text-[clamp(3.75rem,16.5vw,13.75rem)] text-[#F5F5F2]/75">
                {profile.monumentSecond}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Beat 2: Full-height cutout portrait on pure black */}
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduce ? 0.2 : 0.28,
          delay: reduce ? 0 : 0.045,
          ease: EASE_OUT,
        }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-[78svh] items-end justify-center sm:h-[88svh] lg:h-[94svh]"
      >
        <img
          src={profile.portraitFront}
          alt={profile.name}
          className="h-full w-auto max-w-none object-contain object-bottom [mask-image:linear-gradient(to_bottom,#000_78%,transparent_100%)]"
        />
      </motion.div>

      {/* Bottom vignette for foreground legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-t from-black via-black/75 to-transparent lg:h-36"
      />

      {/* Beat 3: Foreground 12-column editorial metadata */}
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduce ? 0.2 : 0.24,
          delay: reduce ? 0 : 0.1,
          ease: EASE_OUT,
        }}
        className="relative z-30 mx-auto w-full max-w-[1400px] px-5 pb-8 sm:px-8 sm:pb-10 lg:px-12 lg:pb-12"
      >
        <div className="grid grid-cols-4 items-end gap-x-5 gap-y-6 md:grid-cols-12 lg:gap-x-6">
          <div className="col-span-4 md:col-span-4">
            {/* Accent Color Use #1 */}
            <div className="mb-3 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 bg-[#E86238]"
              />
              <span className="type-index text-[#E86238]">
                {profile.availabilityLabel}
              </span>
            </div>

            <h1 className="type-subhead text-xl text-[#F5F5F2] sm:text-2xl">
              {profile.name}
            </h1>
            <p className="type-editorial mt-1 text-2xl text-[#D4D4D4] italic sm:text-3xl">
              {profile.focusAreas[0]} &amp; {profile.focusAreas[1]}
            </p>
          </div>

          <div className="col-span-4 flex flex-col items-start gap-4 md:col-span-4 md:col-start-9 md:items-end md:text-right">
            <div>
              <p className="type-index text-[#A3A3A3]">{profile.location}</p>
              <p className="type-prose mt-1 text-sm text-[#A3A3A3]">
                B.Tech CST · Lovely Professional University &apos;29
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#focus"
                className="type-index editorial-btn inline-block px-4 py-2.5"
              >
                Read Profile
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="type-index editorial-link text-[#A3A3A3] underline decoration-white/25 underline-offset-4"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
