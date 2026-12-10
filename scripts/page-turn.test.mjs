import { test } from "node:test";
import assert from "node:assert/strict";
import { createSwipeState, readPageSwipe, touchPageDirection } from "../src/lib/page-turn.mjs";
const tracker=()=>{
  let state=createSwipeState(), time=0;
  return (dx,dy=0,delay=16,deltaMode=0,modified=false)=>{
    time+=delay;
    const result=readPageSwipe(state,{deltaX:dx,deltaY:dy,deltaMode,at:time,modified});
    state=result.state;
    return result;
  };
};
test("a deliberate horizontal trackpad swipe accumulates into a single page turn",()=>{
  const step=tracker();
  assert.equal(step(5,1).direction,null);
  assert.equal(step(20,3).capture,true);
  assert.equal(step(30,2).direction,1);
  for(let i=0;i<20;i++)assert.equal(step(100,1).direction,null);
  assert.equal(step(-70,0,250).direction,-1);
});
test("vertical reading scroll and pinch zoom never turn pages or get captured",()=>{
  const step=tracker();
  for(let i=0;i<10;i++){
    const result=step(5,45);
    assert.equal(result.direction,null);assert.equal(result.capture,false);
  }
  assert.equal(step(90,0,250,0,true).capture,false);
  assert.equal(step(15,28,250).capture,false);
  assert.equal(step(1,50).direction,null);
});
test("line-mode horizontal input, direction changes and new gestures work without momentum spill",()=>{
  const step=tracker();
  assert.equal(step(-4,0,16,1).direction,-1);
  assert.equal(step(12,0,16,1).direction,null);
  assert.equal(step(4,0,250,1).direction,1);
  assert.equal(step(-3,0,250).direction,null);
  assert.equal(step(2,0).direction,null);
});
test("touch swipes turn in the physical direction and ignore vertical movement",()=>{
  assert.equal(touchPageDirection(-85,10),1);
  assert.equal(touchPageDirection(80,8),-1);
  assert.equal(touchPageDirection(-20,4),null);
  assert.equal(touchPageDirection(-70,80),null);
});
