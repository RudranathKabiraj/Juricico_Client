"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1,
    });

    (window as any).lenis = lenis;

    // Observe body resizing to keep scroll height in sync (fixes lags/clamping on dynamic pages like Team)
    const resizeObserver = new ResizeObserver(() => {
      lenis.resize();
    });
    resizeObserver.observe(document.body);

    // Global listener for smooth scrolling to anchor links
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");
      if (anchor && anchor.hash && anchor.origin === window.location.origin) {
        if (anchor.pathname === window.location.pathname) {
          const element = document.querySelector(anchor.hash);
          if (element) {
            e.preventDefault();
            lenis.scrollTo(element as HTMLElement, { offset: -100, duration: 1.2 });
            window.history.pushState(null, "", anchor.hash);
          }
        }
      }
    };
    window.addEventListener("click", handleGlobalClick);

    // Handle initial hash link on load (e.g. navigating from home page to /team#partner-slug)
    if (window.location.hash) {
      setTimeout(() => {
        const target = document.querySelector(window.location.hash);
        if (target) {
          lenis.scrollTo(target as HTMLElement, { offset: -100, duration: 1.2 });
        }
      }, 400);
    }

    return () => {
      lenis.destroy();
      resizeObserver.disconnect();
      window.removeEventListener("click", handleGlobalClick);
      delete (window as any).lenis;
    };
  }, []);

  return null;
}
