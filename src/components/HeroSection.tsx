import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Cloud, Cpu, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { AskPavanWidget } from './AskPavanWidget';
import { CloudBackdrop } from './CloudBackdrop';
import { NimbusHeroMascot } from './CloudMascots';
import { NeuralCloudCanvas } from './NeuralCloudCanvas';

export function HeroSection() {
  const { profile } = portfolioData;
  const [assistantTyping, setAssistantTyping] = useState(true);

  return (
    <section
      id="hero"
      className="sky-hero-surface relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800"
    >
      <NeuralCloudCanvas />
      <CloudBackdrop />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-12 pb-20 sm:px-6 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50/90 px-3.5 py-1 font-mono text-xs font-medium text-emerald-800 shadow-xs dark:border-emerald-400/35 dark:bg-emerald-400/15 dark:text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {profile.statusBadge}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/85 px-3 py-1 font-mono text-xs text-slate-700 shadow-xs dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                {profile.location}
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.15rem] lg:leading-[1.12] dark:text-white">
              {profile.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50/90 px-3 py-1 font-mono text-xs font-medium text-sky-800 dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-200">
                <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
                {profile.focusAreas[0]}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50/90 px-3 py-1 font-mono text-xs font-medium text-indigo-800 dark:border-indigo-400/30 dark:bg-indigo-400/15 dark:text-indigo-200">
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                {profile.focusAreas[1]}
              </span>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
              {profile.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#lab"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                Active Lab
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800/85 dark:text-slate-100 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
              >
                Contact
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/75 px-4 py-2.5 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:border-indigo-400/50 dark:hover:text-indigo-200"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="space-y-4 lg:col-span-5"
          >
            <NimbusHeroMascot isThinking={assistantTyping} />
            <AskPavanWidget onTypingChange={setAssistantTyping} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
