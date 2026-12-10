export const SWIPE_IDLE_MS: number;
export const SWIPE_THRESHOLD: number;
export type PageSwipeState = {
  axis: "horizontal" | "vertical" | null;
  x: number;
  horizontal: number;
  vertical: number;
  consumed: boolean;
  lastAt: number;
};
export function createSwipeState(): PageSwipeState;
export function readPageSwipe(previous: PageSwipeState, event: {deltaX:number;deltaY:number;deltaMode:number;at:number;pageSize?:number;modified?:boolean}): {state:PageSwipeState;capture:boolean;direction:1|-1|null};
export function touchPageDirection(dx:number,dy:number):1|-1|null;
