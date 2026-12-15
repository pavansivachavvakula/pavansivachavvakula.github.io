import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';
import { EASE_OUT } from '../motion/tokens';

const NAV_LINKS = [
  { id: 'focus', label: 'Focus' },
  { id: 'skills', label: 'Stack' },
  { id: 'certifications', label: 'Credentials' },
  { id: 'lab', label: 'Lab' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const sections = ['hero', ...NAV_LINKS.map((link) => link.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/12 bg-black/85 backdrop-blur-md">
      <div className="mx-auto grid max-w-[1400px] grid-cols-4 items-center gap-x-5 px-5 py-4 sm:px-8 md:grid-cols-12 lg:gap-x-6 lg:px-12">
        <a
          href="#hero"
          className="type-index editorial-link col-span-2 text-[#F5F5F2] md:col-span-4"
        >
          CHAVVAKULA
        </a>

        <nav
          className="col-span-6 hidden items-center gap-6 md:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`type-index editorial-link relative py-1 ${
                  isActive ? 'text-[#F5F5F2]' : 'text-[#737373]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: reduce ? 1 : 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: reduce ? 0.16 : 0.2, ease: EASE_OUT }}
                    style={{ transformOrigin: 'left' }}
                    className="absolute right-0 bottom-0 left-0 h-px bg-[#F5F5F2]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="col-span-2 flex items-center justify-end gap-5 md:col-span-2">
          <a
            href={portfolioData.profile.github}
            target="_blank"
            rel="noreferrer"
            className="type-index editorial-link hidden text-[#A3A3A3] underline decoration-white/25 underline-offset-4 md:inline-block"
          >
            GitHub
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="type-index editorial-btn px-3 py-1.5 md:hidden"
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: reduce ? 0 : -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -4 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            aria-label="Mobile navigation"
            className="border-t border-white/12 bg-black px-5 py-4 sm:px-8 md:hidden"
          >
            <div className="grid grid-cols-2 gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`type-index editorial-link py-2 ${
                    activeId === link.id ? 'text-[#F5F5F2]' : 'text-[#737373]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={portfolioData.profile.github}
                target="_blank"
                rel="noreferrer"
                className="type-index editorial-link col-span-2 border-t border-white/12 pt-3 text-[#F5F5F2]"
              >
                GitHub Profile
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
