"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { findPath } from "@/lib/labyrinth.mjs";
import type { Algorithm, SearchResult, Tile } from "@/lib/labyrinth.mjs";

const columns = 14;
const rows = 9;
const indexAt = (row: number, column: number) => row * columns + column;
const initialStart = indexAt(4, 1);
const initialGoal = indexAt(4, 12);
const brushes = ["Wall", "Weighted", "Clear", "Start", "Goal"] as const;

function initialBoard(): Tile[] {
  const tiles: Tile[] = Array(columns * rows).fill(1);
  for (const [row, column] of [[1,3],[2,3],[3,3],[5,3],[6,3],[7,3],[2,8],[3,8],[5,8],[6,8],[7,8],[2,10],[2,11],[2,12],[6,10],[7,10],[7,11]]) {
    tiles[indexAt(row, column)] = null;
  }
  for (let column = 4; column <= 10; column++) tiles[indexAt(4, column)] = 5;
  return tiles;
}

function tileMaterial(tile: Tile) {
  if (tile === null) return "wall";
  return tile === 1 ? "open" : "weighted";
}

export default function Labyrinth() {
  const [tiles, setTiles] = useState(initialBoard);
  const [start, setStart] = useState(initialStart);
  const [goal, setGoal] = useState(initialGoal);
  const [algorithm, setAlgorithm] = useState<Algorithm>("ucs");
  const [brush, setBrush] = useState<(typeof brushes)[number]>("Wall");
  const [speed, setSpeed] = useState(3);
  const [cursor, setCursor] = useState(initialStart);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const grid = useRef<HTMLDivElement>(null);
  const algorithmSelect = useRef<HTMLSelectElement>(null);

  useEffect(() => { algorithmSelect.current?.focus({ preventScroll: true }); }, []);

  const total = result ? result.visited.length + result.path.length : 0;
  const complete = result !== null && step >= total;

  useEffect(() => {
    if (!playing || !result) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function finishForReducedMotion() {
      if (preference.matches) setStep(total);
    }
    preference.addEventListener("change", finishForReducedMotion);
    const timer = window.setInterval(() => setStep(value => Math.min(total, value + 1)), [0, 125, 80, 47, 26, 12][speed]);
    return () => {
      clearInterval(timer);
      preference.removeEventListener("change", finishForReducedMotion);
    };
  }, [playing, result, speed, total]);

  useEffect(() => {
    if (complete) setPlaying(false);
  }, [complete]);

  function clearSearch() {
    setResult(null);
    setStep(0);
    setPlaying(false);
    setAnnouncement("");
  }

  function run() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (result && !complete) {
      if (reduced) setStep(total);
      else setPlaying(true);
      return;
    }
    const search = findPath({ columns, tiles, start, goal, algorithm });
    setResult(search);
    setStep(reduced ? search.visited.length + search.path.length : 0);
    setPlaying(!reduced);
    setAnnouncement("");
  }

  function reset() {
    clearSearch();
    setTiles(initialBoard());
    setStart(initialStart);
    setGoal(initialGoal);
    setCursor(initialStart);
    setAnnouncement("Labyrinth restored.");
  }

  function edit(index: number) {
    if (playing && !complete) return;
    const endpoint = index === start || index === goal;
    if (endpoint) {
      setAnnouncement("Choose a different tile to edit or place an endpoint.");
      return;
    }
    clearSearch();
    if (brush === "Start") setStart(index);
    if (brush === "Goal") setGoal(index);
    const weight = brush === "Wall" ? null : brush === "Weighted" ? 5 : 1;
    setTiles(current => current.map((tile, position) => position === index ? weight : tile));
    setAnnouncement(`${brush === "Clear" ? "Cleared" : brush} at row ${Math.floor(index / columns) + 1}, column ${index % columns + 1}.`);
  }

  function moveCursor(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const row = Math.floor(index / columns);
    const column = index % columns;
    let next: number;
    switch (event.key) {
      case "ArrowUp": next = indexAt(Math.max(0, row - 1), column); break;
      case "ArrowDown": next = indexAt(Math.min(rows - 1, row + 1), column); break;
      case "ArrowLeft": next = indexAt(row, Math.max(0, column - 1)); break;
      case "ArrowRight": next = indexAt(row, Math.min(columns - 1, column + 1)); break;
      case "Home": next = indexAt(row, 0); break;
      case "End": next = indexAt(row, columns - 1); break;
      default: return;
    }
    event.preventDefault();
    setCursor(next);
    grid.current?.querySelector<HTMLButtonElement>(`[data-tile="${next}"]`)?.focus();
  }

  const explored = Math.min(step, result?.visited.length ?? 0);
  const visited = new Set(result?.visited.slice(0, explored));
  const path = new Set(result?.path.slice(0, Math.max(0, step - explored)));
  const locked = playing && !complete;
  const status = complete
    ? result.cost === null ? `No path found. ${explored} nodes explored.` : `Path cost ${result.cost}. ${explored} nodes explored.`
    : announcement || (locked ? "Search running." : result ? "Search paused." : "Ready to search.");

  return <div className="labyrinth">
    <div className="labyrinth-settings">
      <label>Search algorithm
        <select ref={algorithmSelect} value={algorithm} onChange={event => { clearSearch(); setAlgorithm(event.target.value as Algorithm); }}>
          <option value="ucs">Uniform Cost Search</option>
          <option value="greedy">Greedy Best-First Search</option>
        </select>
      </label>
      <label>Playback speed
        <input type="range" min="1" max="5" value={speed} onChange={event => setSpeed(Number(event.target.value))} />
      </label>
    </div>
    <div className="labyrinth-brushes" role="group" aria-label="Tile editing tools">
      {brushes.map(tool => <button key={tool} type="button" aria-pressed={brush === tool} onClick={() => setBrush(tool)}>
        {tool === "Weighted" ? "Weight 5" : tool}
      </button>)}
    </div>
    <p className="labyrinth-hint" id="labyrinth-hint">Choose a tool, then select a tile. Use arrow keys to move and Enter or Space to edit.</p>
    <div className="labyrinth-tablet">
      <div ref={grid} className="labyrinth-grid" role="grid" aria-label="Labyrinth" aria-describedby="labyrinth-hint" aria-rowcount={rows} aria-colcount={columns}>
        {Array.from({ length: rows }, (_, row) => <div className="labyrinth-row" role="row" key={row}>
          {Array.from({ length: columns }, (_, column) => {
            const index = indexAt(row, column);
            const tile = tiles[index];
            const marker = index === start ? "S" : index === goal ? "G" : tile === 5 ? "5" : "";
            const description = index === start ? "start" : index === goal ? "goal" : tileMaterial(tile);
            const trace = path.has(index) ? "path" : visited.has(index) ? "visited" : undefined;
            return <div role="gridcell" key={index}>
              <button type="button" className="labyrinth-tile" data-tile={index} data-material={tileMaterial(tile)}
                data-marker={index === start || index === goal ? marker : undefined} data-trace={trace}
                aria-label={`Row ${row + 1}, column ${column + 1}, ${description}${trace ? `, ${trace}` : ""}`}
                aria-disabled={locked || undefined} tabIndex={cursor === index ? 0 : -1}
                onFocus={() => setCursor(index)} onKeyDown={event => moveCursor(event, index)} onClick={() => edit(index)}
              >{marker}</button>
            </div>;
          })}
        </div>)}
      </div>
    </div>
    <ul className="labyrinth-legend" aria-label="Map legend">
      <li><i data-key="start" />S Start</li><li><i data-key="goal" />G Goal</li><li><i data-key="wall" />Wall</li>
      <li><i data-key="weighted" />Weight 5</li><li><i data-key="visited" />Explored</li><li><i data-key="path" />Final path</li>
    </ul>
    <div className="labyrinth-command">
      <div className="labyrinth-playback" role="group" aria-label="Search playback">
        <button className="chapter-action" type="button" onClick={locked ? () => setPlaying(false) : run}>
          {locked ? "Pause" : result && !complete ? "Resume" : "Run search"}
        </button>
        <button className="chapter-action" type="button" onClick={reset}>Reset maze</button>
      </div>
      <dl className="labyrinth-metrics">
        <div><dt>Path cost</dt><dd>{complete ? result.cost ?? "No route" : "—"}</dd></div>
        <div><dt>Explored nodes</dt><dd>{explored}</dd></div>
      </dl>
    </div>
    <p className="labyrinth-status" role="status">{status}</p>
    <div className="labyrinth-method">
      {algorithm === "ucs"
        ? <p><strong>Uniform Cost Search</strong> expands the tile with the lowest accumulated cost. With nonnegative tile costs, it finds a minimum-cost route when one exists.</p>
        : <p><strong>Greedy Best-First Search</strong> expands the tile with the smallest Manhattan distance to the goal. It ignores the cost paid so far and does not guarantee a minimum-cost route.</p>}
      <p>Movement is horizontal or vertical. Entering a normal tile costs 1. Entering a weighted tile costs 5. The starting tile is free.</p>
    </div>
  </div>;
}
