"use client";

import { useEffect } from "react";

/**
 * Fades in every [data-reveal] element once, the first time it enters the viewport
 * (including elements already in view on load or after a reload restores the scroll).
 * Runs one IntersectionObserver for the whole page; nothing runs on scroll frames.
 */
export function RevealObserver() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
