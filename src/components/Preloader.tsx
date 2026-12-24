import { useEffect, useState } from "react";
import { COPY, Language, PROFILE } from "../data/portfolioData";

interface PreloaderProps {
  ready: boolean;
  lang: Language;
}

export default function Preloader({ ready, lang }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      // Smoothly ramp to 88% while compiling, then 100% once ready
      const target = ready ? 100 : Math.min(88, (elapsed / 650) * 88);
      setProgress((prev) => {
        const next = prev + (target - prev) * 0.16;
        return target === 100 && next > 99.1 ? 100 : next;
      });

      if (!ready || elapsed < 520) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        window.setTimeout(() => setExiting(true), 160);
        window.setTimeout(() => setGone(true), 920);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [ready]);

  if (gone) return null;

  const display = Math.round(progress).toString().padStart(2, "0");

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#070709] px-6 py-8 sm:px-12 sm:py-10 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
      aria-hidden={exiting}
    >
      <div className="flex items-center justify-between text-[11px] tracking-[0.22em] uppercase font-mono-tech text-[#9A968E]">
        <span>{PROFILE.wordmark}</span>
        <span>{PROFILE.city}</span>
      </div>

      <div className="flex flex-col items-start sm:items-center gap-5">
        <div className="font-serif-editorial italic text-7xl sm:text-8xl tracking-tight text-[#F4F1EA] tabular-nums leading-none">
          {display}
          <span className="text-[#D97742] text-3xl sm:text-4xl not-italic ml-1">%</span>
        </div>
        <div className="w-full max-w-xs h-px bg-[#F4F1EA]/12 overflow-hidden">
          <div
            className="h-full bg-[#D97742] transition-all duration-150 ease-out"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] tracking-[0.2em] uppercase font-mono-tech text-[#64615B]">
        <span>{COPY[lang].preloader.label}</span>
        <span>THREE.JS / GLSL</span>
      </div>
    </div>
  );
}
