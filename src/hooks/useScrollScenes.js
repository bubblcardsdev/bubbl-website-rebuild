import { useEffect } from "react";

// Drives the scroll animations. For every [data-scroll] section it sets
//   --progress (0..1 through the section), --exit (fade-out amount),
//   data-phase (which step is active) and data-visible.
// The CSS in index.css reads those values to animate things.
export function useScrollScenes(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const scenes = Array.from(root.querySelectorAll("[data-scroll]"));
    const roi = root.querySelector(".roi[data-scroll]");
    const roiCards = Array.from(
      root.querySelectorAll(".roi [data-roi-type-card]"),
    );
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const last = new Map();
    let roiProgress = -1;
    const clamp = (v) => Math.min(1, Math.max(0, v));

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const isReduced = reduced.matches;
      const measured = scenes.map((scene) => ({
        scene,
        b: scene.getBoundingClientRect(),
      }));
      let nextRoi = roiProgress < 0 ? 0 : roiProgress;

      measured.forEach(({ scene, b }) => {
        const travel = Math.max(b.height - vh, 1);
        const raw =
          scene.dataset.scroll === "pinned"
            ? -b.top / travel
            : (vh - b.top) / (vh + b.height);
        const progress = isReduced ? +(raw > 0) : clamp(raw);
        const phases = Number(scene.dataset.phases ?? 1);
        const isRoi = scene === roi;
        const exitStart = isRoi ? 0.78 : 0.9;
        const exit =
          isRoi && isReduced
            ? +(raw >= 1)
            : clamp((progress - exitStart) / (1 - exitStart));
        const next = {
          progress: progress.toFixed(3),
          exit: `${(exit * 100).toFixed(1)}%`,
          phase: String(Math.min(phases - 1, Math.floor(progress * phases))),
          visible: String(b.bottom > 0 && b.top < vh),
          roi: exit.toFixed(3),
        };
        const prev = last.get(scene);
        if (!prev || prev.progress !== next.progress)
          scene.style.setProperty("--progress", next.progress);
        if (!prev || prev.exit !== next.exit)
          scene.style.setProperty("--exit", next.exit);
        if (isRoi && (!prev || prev.roi !== next.roi))
          scene.style.setProperty("--roi-exit", next.roi);
        if (!prev || prev.phase !== next.phase)
          scene.dataset.phase = next.phase;
        if (!prev || prev.visible !== next.visible)
          scene.dataset.visible = next.visible;
        last.set(scene, next);
        if (isRoi) nextRoi = progress;
      });

      if (nextRoi !== roiProgress) {
        roiProgress = nextRoi;
        roiCards.forEach((card, index) => {
          const start = index * 0.2;
          const local = isReduced ? 1 : clamp((nextRoi - start) / 0.27);
          card.querySelectorAll("[data-roi-type-text]").forEach((el) => {
            const text = el.dataset.roiTypeText ?? "";
            const delay = Number(el.dataset.roiTypeDelay ?? 0);
            const t = clamp((local - delay) / (1 - delay));
            const shown = text.slice(0, Math.floor(text.length * t));
            const value = el.querySelector("[data-roi-type-value]");
            if (value && value.textContent !== shown) value.textContent = shown;
            const writing = String(t > 0 && t < 1);
            if (el.dataset.writing !== writing) el.dataset.writing = writing;
          });
        });
      }
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ref]);
}
