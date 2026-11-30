export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export function unrollGeometry(progress, fullHeight, initialHeight) {
  const p = clamp(progress);
  const revealed = initialHeight + (fullHeight - initialHeight) * p;
  const radius = 22 - 8 * p;
  const travel = revealed - initialHeight;
  // Paper-length conservation: rotation is the travel divided by the mean roll radius.
  const angle = travel / ((22 + radius) / 2) * 180 / Math.PI;
  return { progress: p, revealed, radius, angle, curl: 1 - p };
}

// Exponential damping makes wheel/trackpad changes continuous without
// introducing spring overshoot. Elapsed time makes it refresh-rate independent.
export function dampProgress(current, target, elapsedMs, timeConstant = 75) {
  const from = clamp(current);
  const to = clamp(target);
  if (Math.abs(to - from) <= .00035 || timeConstant <= 0) return to;
  const next = to + (from - to) * Math.exp(-Math.max(0, elapsedMs) / timeConstant);
  return Math.abs(to - next) <= .00035 ? to : next;
}
