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
      className="scroll-mt-20 border-b border-white/10 bg-[#09101E] py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <SectionHeader title="Credentials" japanese="資格" />

        <div className="border-b border-white/10 lg:col-span-9">
          {portfolioData.certifications.map((cert) => {
            const isSelected = selectedPlaceholder?.id === cert.id;

            return (
              <article
                key={cert.id}
                className="border-t border-white/10 py-6"
              >
                <div className="grid gap-4 sm:grid-cols-9">
                  <div className="sm:col-span-6">
                    <h3 className="text-lg font-semibold text-[#F4EFE6]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#F7D4DE]/90">
                      {cert.issuer}
                    </p>
                    <p className="mt-2.5 max-w-[62ch] text-pretty text-sm leading-relaxed text-[#A8B2C2]">
                      {cert.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-start justify-between gap-2.5 sm:col-span-3 sm:items-end sm:text-right">
                    <span className="font-mono text-xs tabular-nums text-[#A8B2C2]">
                      {cert.date}
                    </span>

                    {cert.certNo && (
                      <span className="font-mono text-xs text-[#F4EFE6]">
                        Cert. No: {cert.certNo}
                      </span>
                    )}

                    {cert.hasVerifyPlaceholder && (
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedPlaceholder(isSelected ? null : cert)
                        }
                        className="yozakura-btn-secondary px-3.5 py-1.5 font-mono text-xs font-medium"
                      >
                        {isSelected ? 'Close' : 'Verify'}
                      </button>
                    )}
                  </div>
                </div>

                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      key={cert.id}
                      initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
                      transition={{ duration: 0.18, ease: EASE_OUT }}
                      style={{ transformOrigin: 'top left' }}
                      role="status"
                      aria-live="polite"
                      className="lacquer-panel mt-4 flex items-start justify-between gap-4 p-4 sm:p-5"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#F4EFE6]">
                          Verification Placeholder — {cert.title}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#A8B2C2]">
                          Issued by {cert.issuer} on {cert.date}. Add your
                          official link to{' '}
                          <code className="font-mono text-[#F7D4DE]">
                            verifyUrl
                          </code>{' '}
                          in{' '}
                          <code className="font-mono text-[#F7D4DE]">
                            src/data/portfolioData.ts
                          </code>
                          .
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedPlaceholder(null)}
                        className="yozakura-btn-secondary shrink-0 px-3 py-1 font-mono text-xs"
                      >
                        Close
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
