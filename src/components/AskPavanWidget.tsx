import { useEffect, useState } from 'react';
import { Bot, RotateCcw, Terminal } from 'lucide-react';
import { portfolioData, type AiPromptPreset } from '../data/portfolioData';

interface AskPavanWidgetProps {
  onTypingChange?: (typing: boolean) => void;
}

export function AskPavanWidget({ onTypingChange }: AskPavanWidgetProps) {
  const presets = portfolioData.aiPresets;
  const [selectedPreset, setSelectedPreset] = useState<AiPromptPreset>(presets[0]);
  const [typedLength, setTypedLength] = useState<number>(0);
  const [isTyping, setIsTyping] = useState<boolean>(true);

  useEffect(() => {
    onTypingChange?.(isTyping);
  }, [isTyping, onTypingChange]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setTypedLength(selectedPreset.response.length);
      setIsTyping(false);
      return;
    }

    setTypedLength(0);
    setIsTyping(true);

    const fullText = selectedPreset.response;
    const interval = window.setInterval(() => {
      setTypedLength((prev) => {
        const next = Math.min(fullText.length, prev + 2);
        if (next >= fullText.length) {
          window.clearInterval(interval);
          setIsTyping(false);
        }
        return next;
      });
    }, 16);

    return () => window.clearInterval(interval);
  }, [selectedPreset]);

  const handleSelectPreset = (preset: AiPromptPreset) => {
    if (preset.id === selectedPreset.id) {
      setTypedLength(0);
      setIsTyping(true);
      setSelectedPreset({ ...preset });
      return;
    }
    setSelectedPreset(preset);
  };

  const handleCompleteNow = () => {
    setTypedLength(selectedPreset.response.length);
    setIsTyping(false);
  };

  const visibleOutput = selectedPreset.response.slice(0, typedLength);

  return (
    <div className="cloud-card overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/80 px-4 py-3 dark:border-slate-700/70 dark:bg-slate-900/50">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <div className="flex items-center gap-1.5 font-mono text-xs font-medium text-slate-700 dark:text-slate-200">
            <Bot className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <span>Ask Pavan&apos;s AI</span>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {isTyping ? 'typing' : 'ready'}
        </span>
      </div>

      <div className="space-y-3.5 p-4 sm:p-5">
        <div className="grid grid-cols-2 gap-2">
          {presets.map((preset) => {
            const active = preset.id === selectedPreset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-all ${
                  active
                    ? 'border-sky-400 bg-sky-50 text-sky-800 shadow-xs dark:border-sky-400/60 dark:bg-sky-400/15 dark:text-sky-200'
                    : 'border-slate-200 bg-white/70 text-slate-700 hover:border-sky-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-sky-400/40 dark:hover:text-white'
                }`}
              >
                <Terminal
                  className={`h-3.5 w-3.5 shrink-0 ${
                    active ? 'text-sky-600 dark:text-sky-400' : 'text-slate-400'
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">{preset.label}</span>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-slate-800/90 bg-[#0f172a] p-4 font-mono text-xs leading-relaxed text-slate-100">
          <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-slate-800 pb-2 text-[11px] text-slate-400">
            <span className="truncate text-sky-300">
              $ pavan {selectedPreset.command}
            </span>
            <div className="flex shrink-0 items-center gap-2">
              {isTyping ? (
                <button
                  type="button"
                  onClick={handleCompleteNow}
                  className="rounded px-1.5 py-0.5 text-[10px] text-sky-300 transition-colors hover:bg-sky-400/15"
                >
                  skip
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSelectPreset(selectedPreset)}
                  aria-label="Replay response"
                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] text-slate-400 transition-colors hover:bg-white/10 hover:text-slate-200"
                >
                  <RotateCcw className="h-2.5 w-2.5" aria-hidden="true" />
                  replay
                </button>
              )}
            </div>
          </div>

          <div className="min-h-[112px] whitespace-pre-line text-slate-200">
            {visibleOutput}
            <span
              aria-hidden="true"
              className={`ml-0.5 inline-block h-3.5 w-1.5 align-middle bg-sky-400 ${
                isTyping ? 'animate-pulse' : 'opacity-40'
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
