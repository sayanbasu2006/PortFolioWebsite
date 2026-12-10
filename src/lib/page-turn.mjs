// Normalize the browser's wheel units and distinguish a deliberate horizontal
// trackpad swipe from vertical reading scroll, diagonal drift and pinch zoom.
export const SWIPE_IDLE_MS = 200;
export const SWIPE_THRESHOLD = 54;
export const createSwipeState = () => ({
  axis: null, x: 0, horizontal: 0, vertical: 0, consumed: false, lastAt: -Infinity,
});

export function readPageSwipe(previous, event) {
  if (event.modified) return { state: createSwipeState(), capture: false, direction: null };
  const state = event.at - previous.lastAt >= SWIPE_IDLE_MS ? createSwipeState() : { ...previous };
  state.lastAt = event.at;
  const multiplier = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? Math.max(1, event.pageSize ?? 800) : 1;
  const dx = event.deltaX * multiplier;
  const dy = event.deltaY * multiplier;
  state.x += dx;
  state.horizontal += Math.abs(dx);
  state.vertical += Math.abs(dy);

  if (state.axis === null && Math.max(state.horizontal,state.vertical) >= 9) {
    if (state.horizontal > state.vertical * 1.25) state.axis = "horizontal";
    else if (state.vertical >= state.horizontal * 1.25) state.axis = "vertical";
  }
  const capture = state.axis === "horizontal";
  let direction = null;
  if (capture && !state.consumed && Math.abs(state.x) >= SWIPE_THRESHOLD) {
    direction = state.x > 0 ? 1 : -1;
    state.consumed = true; // Momentum never advances another page in this gesture.
  }
  return { state, capture, direction };
}

export function touchPageDirection(dx, dy) {
  return Math.abs(dx) >= 54 && Math.abs(dx) > Math.abs(dy) * 1.5 ? (dx < 0 ? 1 : -1) : null;
}
