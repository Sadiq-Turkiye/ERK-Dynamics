"use client";

import { ReactNode, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function PartnerReveal({ children }: { children: ReactNode }) {
  const listRef = useRef<HTMLDivElement>(null);
  useScrollReveal(listRef, {
    selector: ".partner-feature",
    visibleClass: "is-visible",
    armClass: "is-observing",
    threshold: 0.18,
    rootMargin: "0px 0px -8% 0px",
  });

  return (
    <div ref={listRef} className="partner-list partner-reveal">
      {children}
    </div>
  );
}
