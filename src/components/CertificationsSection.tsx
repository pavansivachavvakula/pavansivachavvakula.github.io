import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Calendar,
  ExternalLink,
  Info,
  ShieldCheck,
  X,
} from 'lucide-react';
import { portfolioData, type CertificationItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function CertificationsSection() {
  const [selectedPlaceholder, setSelectedPlaceholder] =
    useState<CertificationItem | null>(null);

  return (
    <section
      id="certifications"
      className="border-t border-slate-200/80 py-16 sm:py-20 dark:border-slate-800"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader eyebrow="Certifications" title="Verified Credentials" />

        <div className="grid gap-5 md:grid-cols-2">
          {portfolioData.certifications.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="cloud-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-600 dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-300">
                    {cert.id.includes('cybersecurity') ? (
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Award className="h-5 w-5" aria-hidden="true" />
                    )}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-300">
                      <Calendar className="h-3 w-3 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
                      {cert.date}
                    </span>

                    {cert.hasVerifyPlaceholder && (
                      <button
                        type="button"
                        onClick={() => setSelectedPlaceholder(cert)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-400/35 dark:bg-emerald-400/15 dark:text-emerald-300 dark:hover:bg-emerald-400/25"
                      >
                        <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        Verify
                        <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-xs font-medium text-sky-700 dark:text-sky-300">
                  {cert.issuer}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {cert.description}
                </p>
              </div>

              {cert.certNo && (
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-200/80 pt-3.5 font-mono text-xs dark:border-slate-700/70">
                  <span className="text-slate-500 dark:text-slate-400">Cert. No:</span>
                  <code className="rounded-md border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-indigo-800 dark:border-indigo-400/30 dark:bg-indigo-400/15 dark:text-indigo-200">
                    {cert.certNo}
                  </code>
                </div>
              )}
            </motion.article>
          ))}
        </div>

        <AnimatePresence>
          {selectedPlaceholder && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              role="status"
              aria-live="polite"
              className="mt-6 flex items-start justify-between gap-4 rounded-2xl border border-emerald-300 bg-emerald-50/90 p-4 text-sm text-slate-800 shadow-sm dark:border-emerald-400/35 dark:bg-slate-800/95 dark:text-slate-200"
            >
              <div className="flex items-start gap-3">
                <Info
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-slate-950 dark:text-white">
                    Verify Badge Placeholder — {selectedPlaceholder.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    Issued by {selectedPlaceholder.issuer} on{' '}
                    {selectedPlaceholder.date}. Add your credential link to{' '}
                    <code className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-sky-700 dark:bg-slate-900 dark:text-sky-300">
                      verifyUrl
                    </code>{' '}
                    in{' '}
                    <code className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-sky-700 dark:bg-slate-900 dark:text-sky-300">
                      src/data/portfolioData.ts
                    </code>
                    .
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlaceholder(null)}
                aria-label="Dismiss verification notice"
                className="rounded-lg p-1 text-slate-500 transition-colors hover:bg-black/5 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
