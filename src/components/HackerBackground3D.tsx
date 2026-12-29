import { useEffect, useRef } from "react";

/**
 * Full-viewport moving 3D background featuring the hooded hacker at a laptop,
 * driven by continuous 3D float keyframes, smooth mouse-tracked 3D tilt,
 * scroll depth parallax, and an animated cyber-particle canvas.
 */
export function HackerBackground3D() {
  const layerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollY = window.scrollY;
    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = nx;
      targetY = ny;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      if (layerRef.current) {
        const rotateY = currentX * 7; // deg
        const rotateX = -currentY * 5; // deg
        const translateX = currentX * -18; // px
        const translateY = currentY * -12 - Math.min(scrollY * 0.04, 80); // px
        layerRef.current.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0) scale(1.08)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
    };

    const count = Math.min(48, Math.floor(window.innerWidth / 30));
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.6 + 0.8,
      color: i % 3 === 0 ? "rgba(159, 255, 193, 0.55)" : "rgba(115, 217, 232, 0.5)",
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(115, 217, 232, ${(1 - dist / 135) * 0.16})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background"
    >
      {/* 3D parallax + continuously floating hacker image */}
      <div
        ref={layerRef}
        className="absolute inset-[-6%] will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <img
          src="/hacker-3d-bg.jpg"
          alt=""
          className="hacker-float-3d h-full w-full object-cover object-center opacity-45 saturate-110"
        />
      </div>

      {/* Subtle cyber grid overlay */}
      <div className="cyber-grid-overlay absolute inset-0 opacity-25" />

      {/* Animated network particles */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-75" />

      {/* Readability vignette & atmospheric gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 72% 32%, transparent 0%, oklch(0.145 0.012 260 / 62%) 55%, oklch(0.145 0.012 260 / 92%) 100%), linear-gradient(180deg, oklch(0.145 0.012 260 / 45%) 0%, oklch(0.145 0.012 260 / 72%) 55%, oklch(0.145 0.012 260 / 94%) 100%)",
        }}
      />
    </div>
  );
}
