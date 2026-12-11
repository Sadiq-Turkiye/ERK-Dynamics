"use client";

import { useEffect } from "react";

const stripSlash = (value: string) => value.replace(/\/+$/, "");

/**
 * Clicking a link to the page you are already on reloads it instead of doing
 * nothing. One document-level handler covers the header, the mobile menu, the
 * footer and the logo without wiring every link individually.
 */
export function useReloadOnSamePageLink() {
  useEffect(() => {
    const reloadOnSamePage = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!anchor || anchor.hasAttribute("download")) return;
      if (anchor.target && anchor.target !== "_self") return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#")) return;

      const url = new URL(href, window.location.href);
      // Leave other origins, in-page anchors and mailto/tel links alone.
      if (url.origin !== window.location.origin || url.hash) return;
      if (stripSlash(url.pathname) !== stripSlash(window.location.pathname)) return;

      event.preventDefault();
      // Stop next/link's own handler, which would swallow the click as a no-op.
      event.stopPropagation();
      // Land at the top rather than wherever the reader had scrolled to.
      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      window.location.reload();
    };

    // Capture phase: React attaches its listeners to the root container, so a
    // bubbling listener would arrive after next/link had already cancelled the
    // event and marked it handled.
    document.addEventListener("click", reloadOnSamePage, true);
    return () => document.removeEventListener("click", reloadOnSamePage, true);
  }, []);
}
