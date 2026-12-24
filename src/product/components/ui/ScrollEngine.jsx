import { useEffect } from "react";
import { clamp01, sceneProgress } from "../../lib/animations";
const ROI_EXIT_START = 0.78;
const DEFAULT_EXIT_START = 0.9;
// Each card starts typing a little after the previous one; the last finishes well before the ROI exit fade.
const TYPE_STAGGER = 0.12;
const TYPE_SPAN = 0.2;

/**
 * Drives every [data-scroll] scene from one rAF-throttled scroll listener and types the ROI figures.
 * It only mutates DOM attributes and custom properties, so the sections stay Server Components.
 */
export function ScrollEngine() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Stacked phone/tablet layout has no pinned scene to scrub through, so the ROI text is shown in full.
    const compact = window.matchMedia("(max-width: 1000px)");
    let frame = 0;
    const update = () => {
      frame = 0;
      // Looked up on every update so the engine follows the live DOM after route changes and re-renders.
      const scenes = Array.from(document.querySelectorAll("[data-scroll]"));
      const roiScene = document.querySelector(".pp-roi[data-scroll]");
      const roiCards = Array.from(
        document.querySelectorAll(".pp-roi [data-roi-type-card]"),
      );
      const viewport = window.innerHeight;
      let roiProgress = 0;
      for (const scene of scenes) {
        const bounds = scene.getBoundingClientRect();
        const kind = scene.dataset.scroll === "pinned" ? "pinned" : "section";
        const raw = sceneProgress(
          kind,
          bounds.top,
          bounds.height,
          viewport,
          scene.offsetHeight,
        );
        const progress = reduced.matches ? (raw > 0 ? 1 : 0) : clamp01(raw);
        const phases = Number(scene.dataset.phases ?? 1);
        const isRoi = scene === roiScene;
        const exitStart = isRoi ? ROI_EXIT_START : DEFAULT_EXIT_START;
        const exitProgress =
          isRoi && reduced.matches
            ? raw >= 1
              ? 1
              : 0
            : clamp01((progress - exitStart) / (1 - exitStart));
        scene.style.setProperty("--progress", progress.toFixed(4));
        scene.style.setProperty(
          "--exit",
          `${(exitProgress * 100).toFixed(2)}%`,
        );
        if (isRoi) {
          roiProgress = progress;
          scene.style.setProperty("--roi-exit", exitProgress.toFixed(4));
        }
        scene.dataset.phase = String(
          Math.min(phases - 1, Math.floor(progress * phases)),
        );
        scene.dataset.visible = String(
          bounds.bottom > 0 && bounds.top < viewport,
        );
      }
      roiCards.forEach((card, index) => {
        const cardProgress =
          reduced.matches || compact.matches
            ? 1
            : clamp01((roiProgress - index * TYPE_STAGGER) / TYPE_SPAN);
        card.querySelectorAll("[data-roi-type-text]").forEach((text) => {
          const fullText = text.dataset.roiTypeText ?? "";
          const delay = Number(text.dataset.roiTypeDelay ?? 0);
          const local = clamp01((cardProgress - delay) / (1 - delay));
          const value = text.querySelector("[data-roi-type-value]");
          if (value)
            value.textContent = fullText.slice(
              0,
              Math.floor(fullText.length * local),
            );
          text.dataset.writing = String(local > 0 && local < 1);
        });
      });
    };
    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", requestUpdate, {
      passive: true,
    });
    window.addEventListener("resize", requestUpdate);
    reduced.addEventListener("change", requestUpdate);
    compact.addEventListener("change", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      reduced.removeEventListener("change", requestUpdate);
      compact.removeEventListener("change", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
