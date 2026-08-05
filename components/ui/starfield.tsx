"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

type Star = {
  x: number;
  y: number;
  r: number;
  /** 0 = far (dim, slow), 1 = near (bright, fast) */
  depth: number;
  twinklePhase: number;
};

const DENSITY = 1 / 11000; // stars per CSS pixel²
const MAX_STARS = 260;

/**
 * Canvas 2D starfield.
 *
 * Chosen over react-three-fiber on purpose: r3f + drei costs ~150 kB gzip and
 * a WebGL context for what is a decorative parallax layer. This is ~3 kB, has
 * no dependencies, and leaves the Lighthouse performance budget intact.
 *
 * Behaviour:
 *  - honours `prefers-reduced-motion` (renders one static frame, no rAF loop)
 *  - pauses when the tab is hidden or the canvas scrolls out of view
 *  - re-reads its colour from CSS custom properties when the theme changes
 */
export function Starfield({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const styles = getComputedStyle(document.documentElement);
    const starColor = styles.getPropertyValue("--star").trim() || "#ffffff";
    const baseOpacity =
      Number.parseFloat(styles.getPropertyValue("--star-opacity")) || 0.8;

    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = true;
    let pointerX = 0;
    let pointerY = 0;

    const seed = () => {
      const count = Math.min(
        MAX_STARS,
        Math.max(40, Math.round(width * height * DENSITY)),
      );
      stars = Array.from({ length: count }, () => {
        const depth = Math.random();
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.4 + depth * 1.1,
          depth,
          twinklePhase: Math.random() * Math.PI * 2,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        // Near stars drift further with the pointer than far ones.
        const parallax = star.depth * 12;
        const twinkle = reduced
          ? 1
          : 0.65 + 0.35 * Math.sin(time * 0.0012 + star.twinklePhase);

        ctx.globalAlpha =
          baseOpacity * (0.35 + star.depth * 0.65) * twinkle;
        ctx.fillStyle = starColor;
        ctx.beginPath();
        ctx.arc(
          star.x + pointerX * parallax,
          star.y + pointerY * parallax,
          star.r,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (time: number) => {
      if (!running) return;
      for (const star of stars) {
        star.y += 0.012 + star.depth * 0.035;
        if (star.y > height + 2) {
          star.y = -2;
          star.x = Math.random() * width;
        }
      }
      draw(time);
      frame = requestAnimationFrame(tick);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    resize();

    if (reduced) {
      draw(0);
      const onResize = () => {
        resize();
        draw(0);
      };
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0 },
    );
    observer.observe(canvas);

    const onVisibility = () =>
      document.hidden ? stop() : requestAnimationFrame(() => start());

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    frame = requestAnimationFrame(tick);

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      // Decorative: never announced, never focusable.
      role="presentation"
    />
  );
}
