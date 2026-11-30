import { clamp } from "./unroll.mjs";

const stage = (progress, start, end) => {
  const t = clamp((progress - start) / (end - start));
  return t * t * (3 - 2 * t);
};

// A single scroll coordinate drives the physical hinges, travel and hand-off.
// Each beat has eased endpoints; all values are deterministic and reversible.
export function entranceGeometry(progress) {
  const p = clamp(progress);
  const opening = stage(p, .04, .69);
  const approach = stage(p, .21, .94);
  const copy = stage(p, .025, .32);
  const dissolve = stage(p, .76, 1);
  return {
    progress: p,
    angle: 87 * opening,
    scale: 1 + .8 * approach,
    light: opening,
    shade: 1 - .88 * opening,
    copyOpacity: 1 - copy,
    copyY: -15 * copy,
    opacity: 1 - dissolve,
  };
}

// The parchment's own scroll coordinate starts at exactly the entrance marker.
export function chapterProgress(scrollY, sectionStart, entranceDistance, revealDistance) {
  return clamp((scrollY - sectionStart - entranceDistance) / Math.max(1, revealDistance));
}
