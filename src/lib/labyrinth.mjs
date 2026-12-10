/**
 * Search a rectangular, four-direction grid. Entering a tile pays its
 * weight. The starting tile is free. Null denotes an impassable tile.
 */
export function findPath({ columns, tiles, start, goal, algorithm }) {
  const rows = tiles.length / columns;
  if (!Number.isInteger(columns) || columns < 1 || !Number.isInteger(rows) || rows < 1 ||
      ![start, goal].every(index => Number.isInteger(index) && index >= 0 && index < tiles.length && tiles[index] !== null) ||
      tiles.some(weight => weight !== null && (!Number.isFinite(weight) || weight < 0)) ||
      !["ucs", "greedy"].includes(algorithm)) {
    throw new RangeError("Invalid labyrinth or search algorithm.");
  }

  const distance = new Array(tiles.length).fill(Infinity);
  const parent = new Array(tiles.length).fill(-1);
  const visited = [];
  const frontier = new Set([start]);
  const discovered = new Set([start]);
  distance[start] = 0;

  const manhattan = index => Math.abs(index % columns - goal % columns) +
    Math.abs(Math.floor(index / columns) - Math.floor(goal / columns));
  const priority = index => algorithm === "ucs" ? distance[index] : manhattan(index);

  while (frontier.size > 0) {
    let current = -1;
    for (const index of frontier) {
      if (current < 0 || priority(index) < priority(current)) current = index;
    }
    frontier.delete(current);
    visited.push(current);

    if (current === goal) {
      const path = [];
      for (let index = goal; index !== -1; index = parent[index]) path.push(index);
      return { visited, path: path.reverse(), cost: distance[goal] };
    }

    const column = current % columns;
    const row = Math.floor(current / columns);
    const neighbors = [
      row > 0 ? current - columns : -1,
      column + 1 < columns ? current + 1 : -1,
      row + 1 < rows ? current + columns : -1,
      column > 0 ? current - 1 : -1,
    ];
    for (const next of neighbors) {
      if (next < 0 || tiles[next] === null) continue;
      const cost = distance[current] + tiles[next];
      const shouldQueue = algorithm === "ucs" ? cost < distance[next] : !discovered.has(next);
      if (!shouldQueue) continue;
      parent[next] = current;
      distance[next] = cost;
      discovered.add(next);
      frontier.add(next);
    }
  }

  return { visited, path: [], cost: null };
}
