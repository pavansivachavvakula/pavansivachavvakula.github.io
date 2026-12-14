import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Cloud,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { CourierCloudMascot } from './CloudMascots';

export function ContactFooter() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profile.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-slate-200/80 bg-white/70 py-16 sm:py-20 dark:border-slate-800 dark:bg-[#0b1222]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="cloud-card rounded-3xl p-6 sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4">
                <CourierCloudMascot />
                <div>
                  <p className="mb-1.5 font-mono text-xs font-semibold tracking-widest text-sky-600 uppercase dark:text-sky-400">
                    Contact
                  </p>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                    Get in Touch
                  </h2>
                </div>
              </div>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                Open to internships and collaborative software projects in Cloud
                Computing and Artificial Intelligence.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-sky-300 bg-sky-50 px-4 py-2.5 font-mono text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 dark:border-sky-400/45 dark:bg-sky-400/15 dark:text-sky-200 dark:hover:bg-sky-400/25"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-700 dark:text-emerald-300">
                        Copied Email!
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-800 transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-indigo-400/50 dark:hover:text-white"
                >
                  <Mail className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                  <span className="font-mono">{profile.email}</span>
                </a>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/90 p-4 transition-colors hover:border-sky-300 dark:border-slate-700 dark:bg-slate-900/75 dark:hover:border-sky-400/50"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
                    <Github className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-950 dark:text-white">
                      GitHub
                    </p>
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      @pavansivachavvakula
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/90 p-4 transition-colors hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900/75 dark:hover:border-indigo-400/50"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-950 dark:text-white">
                      LinkedIn
                    </p>
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      in/pavansivasatyasai
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 font-mono text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Cloud className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <span>{profile.name}</span>
          </div>

          <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            {profile.location}
          </span>
        </div>
      </div>
    </footer>
  );
}
