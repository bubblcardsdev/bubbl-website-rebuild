/** Custom-property bag for inline styles (e.g. `--i`, `--progress`). */
export function cssVars(vars) {
  return vars;
}

/** Initial values for the scroll engine's custom properties. */
export const sceneStyle = cssVars({
  "--progress": "0.0000",
  "--exit": "0.00%",
});
export const roiSceneStyle = cssVars({
  "--progress": "0.0000",
  "--exit": "0.00%",
  "--roi-exit": "0.0000",
});
export const clamp01 = (value) => Math.min(1, Math.max(0, value));

/** Fraction of the scene that has scrolled past: pinned scenes use the sticky range, others the viewport pass. */
export function sceneProgress(kind, top, height, viewport, offsetHeight) {
  const range = Math.max(offsetHeight - viewport, 1);
  return kind === "pinned"
    ? -top / range
    : (viewport - top) / (viewport + height);
}
