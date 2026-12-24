import { useEffect, useRef, useState } from "react";

interface CustomCursorProps {
  mode: "default" | "drag" | "view";
}

export default function CustomCursor({ mode }: CustomCursorProps) {
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;
    setEnabled(true);

    let targetX = -100;
    let targetY = -100;
    let currX = -100;
    let currY = -100;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      currX += (targetX - currX) * 0.18;
      currY += (targetY - currY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currX}px, ${currY}px, 0) translate(-50%, -50%)`;
      }
    };
    loop();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  if (!enabled) return null;

  const isExpanded = mode === "drag" || mode === "view";

  return (
    <div
      ref={ringRef}
      className="fixed top-0 left-0 z-[90] pointer-events-none hidden lg:flex items-center justify-center transition-[width,height,border-color,background-color] duration-300 ease-out rounded-full"
      style={{
        width: isExpanded ? 74 : 26,
        height: isExpanded ? 74 : 26,
        border: isExpanded
          ? "1px solid rgba(217, 119, 66, 0.85)"
          : "1px solid rgba(244, 241, 234, 0.28)",
        backgroundColor: isExpanded ? "rgba(7, 7, 9, 0.72)" : "transparent",
        backdropFilter: isExpanded ? "blur(6px)" : "none",
      }}
      aria-hidden="true"
    >
      {isExpanded && (
        <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#F4F1EA]">
          {mode === "view" ? "VIEW ↗" : "DRAG"}
        </span>
      )}
    </div>
  );
}
