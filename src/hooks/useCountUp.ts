"use client";

import { RefObject, useEffect } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Counts every `[data-count-to]` element inside the container up from zero the
 * first time the container is reached. The final values must already be in the
 * markup, so they are correct before (and without) the script.
 */
export function useCountUp(containerRef: RefObject<HTMLElement | null>, durationMs = 900) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const counters = Array.from(container.querySelectorAll<HTMLElement>("[data-count-to]"));
    if (!counters.length || prefersReducedMotion()) return;

    let raf = 0;
    const run = () => {
      const started = performance.now();
      const step = (now: number) => {
        // easeOutCubic, so the numbers land softly rather than stopping dead.
        const t = Math.min(1, (now - started) / durationMs);
        const eased = 1 - (1 - t) ** 3;
        counters.forEach((node) => {
          node.textContent = String(Math.round(Number(node.dataset.countTo) * eased));
        });
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        run();
      },
      { threshold: 0.4 },
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [containerRef, durationMs]);
}
