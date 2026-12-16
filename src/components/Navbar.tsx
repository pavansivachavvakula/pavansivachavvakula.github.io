import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { EASE_OUT } from '../motion/tokens';

const NAV_LINKS = [
  { id: 'focus', label: 'Focus' },
  { id: 'skills', label: 'Stack' },
  { id: 'certifications', label: 'Credentials' },
  { id: 'lab', label: 'Active Lab' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

function HankoSealIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      className="h-7 w-7 shrink-0"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        rx="3"
        fill="#D6453A"
      />
      <path
        d="M7 7h14v14H7zM14 7v14M7 14h14M10.5 10.5h2v2h-2zM15.5 15.5h2v2h-2z"
        fill="none"
        stroke="#09101E"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.45;

    const tryPlay = () => {
      if (userPausedRef.current) return;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsMuted(audio.muted);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    };

    tryPlay();

    const handleFirstInteraction = () => {
      if (userPausedRef.current) return;
      if (audio.paused) {
        tryPlay();
      }
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, []);

  const handleToggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMuted || audio.paused) {
      userPausedRef.current = false;
      audio.muted = false;
      setIsMuted(false);
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      userPausedRef.current = true;
      audio.muted = true;
      setIsMuted(true);
    }
  };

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
    <motion.header
      initial={{ opacity: 0, y: reduce ? 0 : -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduce ? 0.3 : 0.95,
        delay: reduce ? 0 : 1.05,
        ease: [0.19, 1, 0.22, 1],
      }}
      className="sticky top-0 z-50 border-b border-[#D6453A]/65 bg-[#0D1526]/92 backdrop-blur-md"
    >
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}assets/bg-music.mp3`}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
        <a
          href="#hero"
          className="yozakura-link flex items-center gap-3 text-[#F4EFE6]"
        >
          <HankoSealIcon />
          <span className="font-semibold tracking-[0.22em] text-sm uppercase">
            CHAVVAKULA
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`yozakura-link relative py-1 text-sm font-medium ${
                  isActive ? 'text-[#F7D4DE]' : 'text-[#A8B2C2]'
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
                    className="absolute right-0 bottom-0 left-0 h-0.5 bg-[#D6453A]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleToggleAudio}
            aria-pressed={!isMuted && isPlaying}
            aria-label={
              isMuted || !isPlaying
                ? 'Unmute background music'
                : 'Mute background music'
            }
            className="yozakura-btn-secondary inline-flex h-9 items-center gap-2 px-3 text-xs font-medium"
          >
            {isMuted || !isPlaying ? (
              <>
                <VolumeX className="h-3.5 w-3.5 text-[#A8B2C2]" aria-hidden="true" />
                <span className="hidden sm:inline text-[#A8B2C2]">Muted</span>
              </>
            ) : (
              <>
                <Volume2 className="h-3.5 w-3.5 text-[#F7D4DE]" aria-hidden="true" />
                <span className="hidden sm:inline text-[#F7D4DE]">Sound On</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="yozakura-btn-secondary inline-flex h-9 w-9 items-center justify-center md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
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
            className="border-t border-white/10 bg-[#0D1526] px-5 py-4 sm:px-8 md:hidden"
          >
            <div className="grid grid-cols-2 gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    setMobileOpen(false);
                    window.setTimeout(() => {
                      document.getElementById(link.id)?.scrollIntoView({
                        behavior: reduce ? 'auto' : 'smooth',
                      });
                    }, 190);
                  }}
                  className={`yozakura-link py-1.5 text-sm font-medium ${
                    activeId === link.id ? 'text-[#F7D4DE]' : 'text-[#A8B2C2]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
