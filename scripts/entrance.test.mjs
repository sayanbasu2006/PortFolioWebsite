import { test } from "node:test";
import assert from "node:assert/strict";
import { entranceGeometry, chapterProgress } from "../src/lib/entrance.mjs";

test("the doors, camera and dissolve have exact clamped scroll endpoints", () => {
  const closed = entranceGeometry(-1), open = entranceGeometry(2);
  assert.deepEqual(closed, {progress:0,angle:0,scale:1,light:0,shade:1,copyOpacity:1,copyY:-0,opacity:1});
  assert.equal(open.angle, 87);
  assert.equal(open.scale, 1.8);
  assert.equal(open.opacity, 0);
  assert.equal(open.copyOpacity, 0);
  assert.equal(open.light, 1);
});

test("the door sequence is continuous and reversible, with the hinges opening before the fade", () => {
  let last = entranceGeometry(0);
  for (let i=1; i<=1000; i++) {
    const current = entranceGeometry(i/1000);
    assert.ok(current.angle >= last.angle && current.angle <= 87);
    assert.ok(current.scale >= last.scale && current.scale <= 1.8);
    assert.ok(current.opacity <= last.opacity);
    if (current.opacity < 1) assert.equal(current.angle, 87);
    assert.ok(current.angle-last.angle < 1);
    last = current;
  }
  assert.deepEqual(entranceGeometry(.5), entranceGeometry(.5));
  assert.equal(entranceGeometry(.7).angle, 87);
  assert.equal(entranceGeometry(.7).opacity, 1);
  assert.ok(entranceGeometry(.45).angle > 0 && entranceGeometry(.45).angle < 87);
});

test("the parchment stays rolled until the door timeline ends, including direct and bypass entry", () => {
  for (const lead of [0,640,880,1000]) {
    assert.equal(chapterProgress(lead-1,0,lead,740),0);
    assert.equal(chapterProgress(lead,0,lead,740),0);
    assert.equal(chapterProgress(lead+370,0,lead,740),.5);
    assert.equal(chapterProgress(lead+740,0,lead,740),1);
    assert.equal(chapterProgress(lead+10000,0,lead,740),1);
  }
  assert.equal(chapterProgress(550,100,400,100),.5);
});
