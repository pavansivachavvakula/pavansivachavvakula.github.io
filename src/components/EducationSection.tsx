import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-t border-slate-200/80 py-16 sm:py-20 dark:border-slate-800"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader eyebrow="Education" title="Academic Timeline" />

        <div className="relative space-y-5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-px before:bg-gradient-to-b before:from-sky-500/70 before:via-indigo-400/50 before:to-transparent sm:pl-8">
          {portfolioData.education.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="cloud-card relative rounded-2xl p-6"
            >
              <span
                aria-hidden="true"
                className={`absolute top-7 -left-[25px] flex h-5 w-5 items-center justify-center rounded-full border bg-white sm:-left-[33px] dark:bg-slate-900 ${
                  edu.current
                    ? 'border-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.55)]'
                    : 'border-sky-400'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    edu.current ? 'bg-emerald-500' : 'bg-sky-500'
                  }`}
                />
              </span>

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-600 sm:inline-flex dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-300">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                      {edu.institution}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-sky-700 dark:text-sky-300">
                      {edu.degree}
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-300">
                  {edu.period}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs">
                <span
                  className={`rounded-lg border px-2.5 py-1 font-medium ${
                    edu.current
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-400/35 dark:bg-emerald-400/15 dark:text-emerald-300'
                      : 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-400/30 dark:bg-indigo-400/15 dark:text-indigo-200'
                  }`}
                >
                  {edu.statusOrGrade}
                </span>

                {edu.score && (
                  <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-700 dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-200">
                    {edu.score}
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
