"use client";

import { RefObject, useEffect } from "react";
import { prefersReducedMotion } from "@/lib/motion";

type ScrollRevealOptions = {
  /** Elements inside the container that reveal as they enter the viewport. */
  selector: string;
  /** Class added to each element once it has been seen. */
  visibleClass: string;
  /**
   * Class added to the container once observing starts. Use it to gate the
   * hiding styles, so content stays readable if the script never runs.
   */
  armClass?: string;
  threshold?: number;
  rootMargin?: string;
  /**
   * Reveal everything if the observer has not reported within this many
   * milliseconds. For content that must never stay hidden.
   */
  failsafeMs?: number;
};

/**
 * Reveals elements as they scroll into view. With reduced motion or no
 * IntersectionObserver, every element is shown at once.
 */
export function useScrollReveal(
  containerRef: RefObject<HTMLElement | null>,
  { selector, visibleClass, armClass, threshold, rootMargin, failsafeMs }: ScrollRevealOptions,
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = Array.from(container.querySelectorAll<HTMLElement>(selector));
    if (!items.length) return;
    const revealAll = () => items.forEach((item) => item.classList.add(visibleClass));

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      revealAll();
      return;
    }

    if (armClass) container.classList.add(armClass);

    let reported = false;
    const observer = new IntersectionObserver(
      (entries) => {
        reported = true;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add(visibleClass);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin },
    );
    items.forEach((item) => observer.observe(item));

    // An observer always reports on setup; silence means it is not working.
    const failsafe =
      failsafeMs === undefined
        ? undefined
        : window.setTimeout(() => {
            if (reported) return;
            observer.disconnect();
            revealAll();
          }, failsafeMs);

    return () => {
      window.clearTimeout(failsafe);
      observer.disconnect();
    };
  }, [containerRef, selector, visibleClass, armClass, threshold, rootMargin, failsafeMs]);
}
