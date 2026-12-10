"use client";

import { lazy, Suspense, useState } from "react";

const Labyrinth = lazy(() => import("./Labyrinth"));

export function AlgorithmLab() {
  const [opened, setOpened] = useState(false);

  return <section className="algorithm-lab" id="algorithm-lab" aria-labelledby="labyrinth-title">
    <div className="algorithm-lab-heading">
      <div>
        <span className="phase4-inscription">Algorithm chamber</span>
        <h3 id="labyrinth-title">The Labyrinth</h3>
        <p>Compare how two search strategies cross the same weighted maze.</p>
      </div>
      {!opened && <button type="button" className="chapter-action" onClick={() => setOpened(true)}>Open the labyrinth <span aria-hidden="true">↘</span></button>}
    </div>
    {opened && <Suspense fallback={<p role="status">Opening the labyrinth…</p>}><Labyrinth /></Suspense>}
  </section>;
}
