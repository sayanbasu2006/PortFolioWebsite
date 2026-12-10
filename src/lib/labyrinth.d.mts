export type Algorithm = "ucs" | "greedy";
export type Tile = number | null;
export type SearchResult = { visited: number[]; path: number[]; cost: number | null };

export function findPath(input: {
  columns: number;
  tiles: readonly Tile[];
  start: number;
  goal: number;
  algorithm: Algorithm;
}): SearchResult;
