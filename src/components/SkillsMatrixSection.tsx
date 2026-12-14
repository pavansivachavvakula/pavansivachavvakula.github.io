import { motion } from 'framer-motion';
import {
  Code2,
  Database,
  Globe,
  Monitor,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { portfolioData, type SkillCategory } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'programming-web': Code2,
  databases: Database,
  'operating-systems': Monitor,
  'developer-tools': Wrench,
  'spoken-languages': Globe,
};

function getAccentClasses(accent: SkillCategory['accent']) {
  if (accent === 'indigo') {
    return {
      iconBox:
        'border-indigo-200 bg-indigo-50 text-indigo-600 dark:border-indigo-400/30 dark:bg-indigo-400/15 dark:text-indigo-300',
      pillHover:
        'hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-800 dark:hover:border-indigo-400/50 dark:hover:bg-indigo-400/15 dark:hover:text-indigo-200',
    };
  }
  if (accent === 'emerald') {
    return {
      iconBox:
        'border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-300',
      pillHover:
        'hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-400/15 dark:hover:text-emerald-200',
    };
  }
  return {
    iconBox:
      'border-sky-200 bg-sky-50 text-sky-600 dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-300',
    pillHover:
      'hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800 dark:hover:border-sky-400/50 dark:hover:bg-sky-400/15 dark:hover:text-sky-200',
  };
}

export function SkillsMatrixSection() {
  return (
    <section
      id="skills"
      className="border-t border-slate-200/80 bg-white/55 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader eyebrow="Skills" title="Technical Stack &amp; Languages" />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skillCategories.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.id] ?? Code2;
            const accent = getAccentClasses(group.accent);

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`cloud-card rounded-2xl p-6 ${
                  group.id === 'programming-web' ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="mb-4 flex items-center gap-3">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${accent.iconBox}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-slate-950 dark:text-white">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-lg border border-slate-200 bg-slate-50/90 px-3 py-1.5 font-mono text-xs font-medium text-slate-800 transition-colors dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-200 ${accent.pillHover}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
