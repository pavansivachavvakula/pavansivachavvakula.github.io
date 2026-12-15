import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { portfolioData, type CertificationItem } from '../data/portfolioData';
import { EASE_OUT } from '../motion/tokens';
import { SectionHeader } from './SectionHeader';

export function CertificationsSection() {
  const [selectedPlaceholder, setSelectedPlaceholder] =
    useState<CertificationItem | null>(null);
  const reduce = useReducedMotion();

  return (
    <section
      id="certifications"
      className="border-b border-white/12 bg-black py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-4 gap-x-5 gap-y-10 px-5 sm:px-8 md:grid-cols-12 lg:gap-x-6 lg:px-12">
        <SectionHeader index="03 / Credentials" title="Certifications" />

        <div className="col-span-4 md:col-span-8 md:col-start-5">
          <div className="border-b border-white/12">
            {portfolioData.certifications.map((cert) => (
              <article
                key={cert.id}
                className="grid grid-cols-4 gap-x-5 gap-y-3 border-t border-white/12 py-7 md:grid-cols-8"
              >
                <div className="col-span-4 md:col-span-5">
                  <h3 className="type-subhead text-lg text-[#F5F5F2]">
                    {cert.title}
                  </h3>
                  <p className="type-index mt-1.5 text-[#A3A3A3]">{cert.issuer}</p>
                  <p className="type-prose mt-3 text-sm">{cert.description}</p>
                </div>

                <div className="col-span-4 flex flex-col items-start justify-between gap-3 md:col-span-3 md:items-end md:text-right">
                  <span className="type-index">{cert.date}</span>

                  {cert.certNo && (
                    <span className="type-index text-[#D4D4D4]">
                      No. {cert.certNo}
                    </span>
                  )}

                  {cert.hasVerifyPlaceholder && (
                    <button
                      type="button"
                      onClick={() => setSelectedPlaceholder(cert)}
                      className="type-index editorial-btn px-3 py-1.5"
                    >
                      Verify
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>

          <AnimatePresence>
            {selectedPlaceholder && (
              <motion.div
                key={selectedPlaceholder.id}
                initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                style={{ transformOrigin: 'top left' }}
                role="status"
                aria-live="polite"
                className="smoky-glass mt-6 flex items-start justify-between gap-4 p-5"
              >
                <div>
                  <p className="type-subhead text-sm text-[#F5F5F2]">
                    Verification Placeholder — {selectedPlaceholder.title}
                  </p>
                  <p className="type-prose mt-1.5 text-xs">
                    Issued by {selectedPlaceholder.issuer} on{' '}
                    {selectedPlaceholder.date}. Add your official link to{' '}
                    <code className="font-mono text-[#F5F5F2]">verifyUrl</code> in{' '}
                    <code className="font-mono text-[#F5F5F2]">
                      src/data/portfolioData.ts
                    </code>
                    .
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPlaceholder(null)}
                  className="type-index editorial-btn shrink-0 px-2.5 py-1"
                >
                  Close
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
