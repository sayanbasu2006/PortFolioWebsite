import assert from "node:assert/strict";
import { test } from "node:test";
import { findPath } from "../src/lib/labyrinth.mjs";

const weightedBoard = {
  columns: 5, start: 5, goal: 9,
  tiles: [1, 1, 1, 1, 1, 1, 5, 5, 5, 1, 1, 1, 1, 1, 1],
};

test("UCS finds the cheaper detour and Greedy takes the costly direct route", () => {
  const ucs = findPath({ ...weightedBoard, algorithm: "ucs" });
  const greedy = findPath({ ...weightedBoard, algorithm: "greedy" });
  assert.equal(ucs.cost, 6);
  assert.equal(greedy.cost, 16);
  for (const { visited, path, cost } of [ucs, greedy]) {
    assert.equal(path.at(0), weightedBoard.start);
    assert.equal(path.at(-1), weightedBoard.goal);
    assert.equal(visited.length, new Set(visited).size);
    assert.equal(path.slice(1).reduce((sum, index) => sum + weightedBoard.tiles[index], 0), cost);
    for (const [i, cell] of path.slice(1).entries()) {
      assert.equal(Math.abs(cell % 5 - path[i] % 5) + Math.abs(Math.floor(cell / 5) - Math.floor(path[i] / 5)), 1);
    }
  }
});

test("both searches report no route and never wrap between rows", () => {
  for (const algorithm of ["ucs", "greedy"]) {
    assert.deepEqual(findPath({ columns: 2, tiles: [null, 1, 1, null], start: 1, goal: 2, algorithm }),
      { visited: [1], path: [], cost: null });
  }
});

test("UCS supports zero-cost tiles and excludes the starting tile from the total", () => {
  const result = findPath({ columns: 3, tiles: [10, 0, 1], start: 0, goal: 2, algorithm: "ucs" });
  assert.deepEqual(result, { visited: [0, 1, 2], path: [0, 1, 2], cost: 1 });
  assert.equal(findPath({ columns: 1, tiles: [5], start: 0, goal: 0, algorithm: "ucs" }).cost, 0);
  assert.throws(() => findPath({ columns: 2, tiles: [1, -1], start: 0, goal: 1, algorithm: "ucs" }), RangeError);
});

test("UCS agrees with independent edge relaxation on seeded blocked and weighted mazes", () => {
  let seed = 112604;
  const next = () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  for (let trial = 0; trial < 80; trial++) {
    const columns = 6;
    const tiles = Array.from({ length: 30 }, () => next() < 0.23 ? null : Math.floor(next() * 6));
    const start = 0;
    const goal = tiles.length - 1;
    tiles[start] = 1;
    tiles[goal] = 1;
    const distances = tiles.map((_, index) => index === start ? 0 : Infinity);
    for (let step = 0; step < tiles.length; step++) {
      for (const [from, weight] of tiles.entries()) {
        if (weight === null) continue;
        for (const [to, cost] of tiles.entries()) {
          const rowDelta = Math.abs(Math.floor(to / columns) - Math.floor(from / columns));
          const columnDelta = Math.abs(to % columns - from % columns);
          if (cost !== null && rowDelta + columnDelta === 1) distances[to] = Math.min(distances[to], distances[from] + cost);
        }
      }
    }
    const result = findPath({ columns, tiles, start, goal, algorithm: "ucs" });
    assert.equal(result.cost, Number.isFinite(distances[goal]) ? distances[goal] : null);
    assert.equal(result.visited.length, new Set(result.visited).size);
  }
});
