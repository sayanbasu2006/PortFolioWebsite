export function clamp(value: number, min?: number, max?: number): number;
export function unrollGeometry(progress: number, fullHeight: number, initialHeight: number): {progress:number;revealed:number;radius:number;angle:number;curl:number};
export function dampProgress(current: number, target: number, elapsedMs: number, timeConstant?: number): number;
