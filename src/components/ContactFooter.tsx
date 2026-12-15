import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';
import { EASE_OUT } from '../motion/tokens';

export function ContactFooter() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);
  const reduce = useReducedMotion();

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
    <footer id="contact" className="bg-black pt-20 pb-12 sm:pt-28">
      <div className="mx-auto grid max-w-[1400px] grid-cols-4 gap-x-5 gap-y-12 px-5 sm:px-8 md:grid-cols-12 lg:gap-x-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reduce ? 0.2 : 0.22, ease: EASE_OUT }}
          className="col-span-4 md:col-span-6"
        >
          <p className="type-index mb-3">06 / Contact</p>
          <h2 className="type-editorial text-4xl text-[#F5F5F2] sm:text-6xl">
            Open to internships and collaborative engineering work.
          </h2>
        </motion.div>

        <div className="col-span-4 flex flex-col justify-between gap-8 md:col-span-5 md:col-start-8">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              {/* Accent Color Use #2 */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="type-index editorial-btn-accent px-5 py-3 font-medium text-black"
              >
                {copied ? 'Email Copied' : 'Copy Email'}
              </button>

              <a
                href={`mailto:${profile.email}`}
                className="type-index editorial-btn inline-block px-5 py-3"
              >
                Send Mail
              </a>
            </div>

            <p className="font-mono text-xs text-[#A3A3A3]">{profile.email}</p>
          </div>

          <div className="grid grid-cols-2 gap-6 border-t border-white/12 pt-6">
            <div>
              <p className="type-index mb-2">GitHub</p>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="type-prose editorial-link text-sm text-[#F5F5F2] underline decoration-white/25 underline-offset-4"
              >
                @pavansivachavvakula
              </a>
            </div>

            <div>
              <p className="type-index mb-2">LinkedIn</p>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="type-prose editorial-link text-sm text-[#F5F5F2] underline decoration-white/25 underline-offset-4"
              >
                in/pavansivasatyasai
              </a>
            </div>
          </div>
        </div>

        <div className="col-span-4 mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/12 pt-6 sm:flex-row sm:items-center md:col-span-12">
          <span className="type-index text-[#A3A3A3]">{profile.name}</span>
          <span className="type-index">{profile.location}</span>
        </div>
      </div>
    </footer>
  );
}
