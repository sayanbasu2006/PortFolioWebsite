import { test } from "node:test";
import assert from "node:assert/strict";
import { dampProgress, unrollGeometry } from "../src/lib/unroll.mjs";
test("unrolling reveals exactly the full paper without scaling the text", ()=> {
  assert.equal(unrollGeometry(0, 600, 120).revealed, 120);
  assert.equal(unrollGeometry(1, 600, 120).revealed, 600);
});
test("rolling is clamped, deterministic, and reversible", ()=>{
  assert.deepEqual(unrollGeometry(-3,600,120), unrollGeometry(0,600,120));
  assert.deepEqual(unrollGeometry(3,600,120), unrollGeometry(1,600,120));
  const steps=[0,.25,.5,.75,1].map(p=>unrollGeometry(p,600,120));
  for(let i=1;i<steps.length;i++){
    assert.ok(steps[i].angle>steps[i-1].angle);
    assert.ok(steps[i].radius<steps[i-1].radius);
  }
  assert.deepEqual(unrollGeometry(.25,600,120),steps[1]);
});

test("a wheel jump eases continuously without overshooting and settles at the target", () => {
  let current = 0;
  let last = current;
  for (let i = 0; i < 60; i++) {
    current = dampProgress(current, 1, 1000/60);
    assert.ok(current >= last && current <= 1);
    if (i === 0) assert.ok(current > 0 && current < .3);
    last = current;
  }
  assert.equal(current, 1);
});
test("damping is refresh-rate independent and reverses toward a new target", () => {
  let p60 = 0, p120 = 0;
  for (let i = 0; i < 12; i++) p60 = dampProgress(p60, .8, 1000/60);
  for (let i = 0; i < 24; i++) p120 = dampProgress(p120, .8, 1000/120);
  assert.ok(Math.abs(p60-p120) < 1e-10);
  const reverse = dampProgress(p60, .2, 1000/60);
  assert.ok(reverse < p60 && reverse > .2);
  assert.equal(dampProgress(.5001, .5, 16), .5);
});
