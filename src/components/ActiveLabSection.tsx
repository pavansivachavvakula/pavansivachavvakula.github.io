import { motion } from 'framer-motion';
import { GitBranch, Loader2, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { LabSpriteMascot } from './CloudMascots';
import { SectionHeader } from './SectionHeader';

export function ActiveLabSection() {
  return (
    <section
      id="lab"
      className="border-t border-slate-200/80 bg-white/55 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Active Lab"
          title="Deployment Pipeline"
          aside={<LabSpriteMascot />}
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {portfolioData.labProjects.map((project, idx) => {
            const isInProgress = project.status === 'In Progress';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="cloud-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                      <GitBranch className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                      {project.pipelineId}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                        isInProgress
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-400/35 dark:bg-emerald-400/15 dark:text-emerald-300'
                          : 'border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-400/35 dark:bg-indigo-400/15 dark:text-indigo-300'
                      }`}
                    >
                      {isInProgress ? (
                        <Loader2
                          className="h-3 w-3 animate-spin"
                          aria-hidden="true"
                        />
                      ) : (
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                      )}
                      {project.status}
                    </span>
                  </div>

                  <p className="font-mono text-[11px] font-medium tracking-wider text-sky-700 uppercase dark:text-sky-300">
                    {project.domain}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-slate-950 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/80 pt-4 dark:border-slate-700/70">
                  {project.plannedStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
