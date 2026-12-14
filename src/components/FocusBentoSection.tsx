import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Cloud, Cpu, Database, Globe } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

function CloudArchitectureDiagram() {
  const shouldReduceMotion = useReducedMotion();

  const nodes = [
    {
      label: 'Web Layer',
      sub: 'HTML • CSS • JS',
      icon: Globe,
      tone: 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-300',
    },
    {
      label: 'AI & Core Logic',
      sub: 'Python • C • C++',
      icon: Cpu,
      tone: 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-400/30 dark:bg-indigo-400/15 dark:text-indigo-300',
    },
    {
      label: 'Data Engine',
      sub: 'PostgreSQL • MySQL • MongoDB',
      icon: Database,
      tone: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-300',
    },
    {
      label: 'Cloud OS',
      sub: 'Linux • Windows • macOS',
      icon: Cloud,
      tone: 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-300',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: 0.12 }}
      className="cloud-card cloud-blueprint-dots mt-5 rounded-2xl p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-300">
          Stack Flow
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Cloud + AI Stack
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          return (
            <div key={node.label} className="relative flex items-center">
              <div className="w-full rounded-xl border border-slate-200/90 bg-white/95 p-3.5 shadow-xs dark:border-slate-700/80 dark:bg-slate-900/80">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${node.tone}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      {node.label}
                    </p>
                    <p className="truncate font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      {node.sub}
                    </p>
                  </div>
                </div>
              </div>

              {index < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden h-0.5 w-4 shrink-0 overflow-hidden bg-slate-200 sm:block dark:bg-slate-700"
                >
                  <motion.div
                    className="h-full w-2 rounded-full bg-sky-500 dark:bg-sky-400"
                    animate={shouldReduceMotion ? undefined : { x: [-8, 16] }}
                    transition={{
                      duration: 1.3,
                      repeat: Infinity,
                      ease: 'linear',
                      delay: index * 0.25,
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

export function FocusBentoSection() {
  const { focusTracks } = portfolioData;

  return (
    <section id="focus" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <SectionHeader eyebrow="Focus Areas" title="Cloud Computing &amp; Artificial Intelligence" />

      <div className="grid gap-5 md:grid-cols-2">
        {focusTracks.map((track, idx) => {
          const isSky = track.accent === 'sky';
          const Icon = isSky ? Cloud : Cpu;

          return (
            <motion.article
              key={track.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="cloud-card rounded-2xl p-6 sm:p-7"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${
                    isSky
                      ? 'border-sky-200 bg-sky-50 text-sky-600 dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-300'
                      : 'border-indigo-200 bg-indigo-50 text-indigo-600 dark:border-indigo-400/30 dark:bg-indigo-400/15 dark:text-indigo-300'
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] font-medium tracking-wider text-slate-500 dark:text-slate-400">
                  {track.tag}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                {track.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {track.description}
              </p>

              <ul className="mt-5 space-y-2">
                {track.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                  >
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 ${
                        isSky
                          ? 'text-sky-600 dark:text-sky-400'
                          : 'text-indigo-600 dark:text-indigo-400'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>

      <CloudArchitectureDiagram />
    </section>
  );
}
