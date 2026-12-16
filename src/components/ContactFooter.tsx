import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Copy, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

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
    <footer id="contact" className="scroll-mt-20 bg-[#070C17] pt-20 pb-12 sm:pt-24">
      <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: reduce ? 0.3 : 0.72, ease: [0.19, 1, 0.22, 1] }}
          className="lg:col-span-6"
        >
          <h2
            className="text-3xl font-bold tracking-tight text-[#F4EFE6] sm:text-5xl"
            style={{ fontFamily: 'var(--font-display)', lineHeight: 1.12 }}
          >
            Open to internships and collaborative engineering work.
          </h2>
          <div className="mt-4 flex items-center gap-2.5">
            <span aria-hidden="true" className="h-px w-6 bg-[#D6453A]" />
            <span
              className="text-xs tracking-[0.28em] text-[#F7D4DE]/75"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              連絡
            </span>
          </div>
        </motion.div>

        <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:col-start-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="yozakura-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${profile.email}`}
                className="yozakura-btn-secondary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium"
              >
                <Mail className="h-4 w-4 text-[#A8B2C2]" aria-hidden="true" />
                <span>Send Mail</span>
              </a>
            </div>

            <p className="font-mono text-xs text-[#A8B2C2]">{profile.email}</p>
          </div>

          <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-6">
            <div>
              <p className="font-mono text-xs text-[#7C8698]">GitHub</p>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="yozakura-link mt-1.5 inline-block text-sm text-[#F4EFE6] underline decoration-white/25"
              >
                @pavansivachavvakula
              </a>
            </div>

            <div>
              <p className="font-mono text-xs text-[#7C8698]">LinkedIn</p>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="yozakura-link mt-1.5 inline-block text-sm text-[#F4EFE6] underline decoration-white/25"
              >
                in/pavansivasatyasai
              </a>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-start justify-between gap-3 border-t border-[#D6453A]/45 pt-6 font-mono text-xs text-[#A8B2C2] sm:flex-row sm:items-center lg:col-span-12">
          <span>{profile.name}</span>
          <span>{profile.location}</span>
        </div>
      </div>
    </footer>
  );
}
