import { useEffect, useState } from "react";

/**
 * Adds a sleek top scroll-progress bar and a subtle mouse-following cyber spotlight.
 */
export function CyberEnhancements() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };

    const onMouseMove = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <>
      {/* Top cyber scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 h-[2.5px] bg-gradient-to-r from-primary via-emerald-400 to-violet shadow-[0_0_10px_oklch(0.82_0.135_205)] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Subtle interactive cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[5] transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, oklch(0.82 0.135 205 / 0.065), transparent 65%)`,
        }}
      />
    </>
  );
}
