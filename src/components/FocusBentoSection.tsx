import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const EXPO_EASE = [0.19, 1, 0.22, 1] as const;

export function FocusBentoSection() {
  const { profile, focusTracks } = portfolioData;
  const reduce = useReducedMotion();

  return (
    <section
      id="focus"
      className="scroll-mt-20 border-b border-white/10 bg-[#09101E] py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <SectionHeader title="Focus" japanese="焦点" />

        <div className="space-y-10 lg:col-span-9">
          <motion.p
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: reduce ? 0.3 : 0.72, ease: EXPO_EASE }}
            className="max-w-[68ch] text-pretty text-lg leading-relaxed text-[#F4EFE6] sm:text-xl"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            {profile.summary}
          </motion.p>

          <div className="grid gap-6 md:grid-cols-2">
            {focusTracks.map((track, idx) => (
              <motion.article
                key={track.id}
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: reduce ? 0.3 : 0.7,
                  delay: reduce ? 0 : idx * 0.08,
                  ease: EXPO_EASE,
                }}
                className="lacquer-panel flex flex-col justify-between p-6 sm:p-7"
              >
                <div>
                  <h3
                    className="text-xl font-bold text-[#F4EFE6]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {track.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A8B2C2] sm:text-base">
                    {track.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-white/10 pt-4 text-sm text-[#D8DFEB]">
                  {track.points.map((point) => (
                    <li key={point} className="flex items-baseline gap-2.5">
                      <span
                        aria-hidden="true"
                        className="inline-block h-1.5 w-1.5 shrink-0 bg-[#D6453A]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
