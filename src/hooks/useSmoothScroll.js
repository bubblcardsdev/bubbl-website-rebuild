import { useEffect } from "react";
import Lenis from "lenis";

// Smooth (eased) mouse-wheel scrolling, same feel as the live site.
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, anchors: true });
    let id = 0;
    const raf = (t) => {
      lenis.raf(t);
      id = window.requestAnimationFrame(raf);
    };
    id = window.requestAnimationFrame(raf);
    return () => {
      window.cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);
}
