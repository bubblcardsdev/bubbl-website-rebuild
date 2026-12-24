import { useEffect } from "react";

/** Cards that animate in as they scroll into view. On phones the pinned scroll scenes stack naturally, so these get a reveal instead. */
const TARGETS =
  ".pp-record, .pp-clean-record, .pp-stakeholder-card, .pp-metric-card, .pp-pilot-step, .pp-workflow-card";
const STAGGER_MS = 90;

/**
 * Scroll-triggered reveal for the stacked mobile layout. It only tags elements (`data-in`) as they enter the viewport;
 * the hidden/visible styles live in a `max-width: 700px` block of globals.css, so desktop scroll scenes are untouched.
 */
export function MobileReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.querySelector(".pp-root");
    if (!root) return;
    const items = Array.from(document.querySelectorAll(TARGETS));
    if (!items.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target;
          if (!entry.isIntersecting) {
            // Fully off screen: reset so the animation plays again next time it scrolls into view
            el.removeAttribute("data-in");
            continue;
          }
          if (entry.intersectionRatio < 0.18 || el.hasAttribute("data-in"))
            continue;
          const siblings = Array.from(el.parentElement?.children ?? []).filter(
            (child) => child.matches(TARGETS),
          );
          el.style.setProperty(
            "--reveal-delay",
            `${Math.max(0, siblings.indexOf(el)) * STAGGER_MS}ms`,
          );
          el.setAttribute("data-in", "");
        }
      },
      {
        threshold: [0, 0.18],
        rootMargin: "0px 0px -6% 0px",
      },
    );
    items.forEach((el) => observer.observe(el));
    root.setAttribute("data-reveal", "");
    return () => {
      observer.disconnect();
      root.removeAttribute("data-reveal");
      items.forEach((el) => el.removeAttribute("data-in"));
    };
  }, []);
  return null;
}
