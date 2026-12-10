"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { createSwipeState, readPageSwipe, touchPageDirection } from "@/lib/page-turn.mjs";
import type { Volume } from "@/data/skills";
import { romanPage } from "@/data/skills";
import { BookCover, volumeMaterial } from "./BookArt";
import { ManuscriptLeaf } from "./ManuscriptPages";

export type BookOrigin = {left:number;top:number;width:number;height:number};
type Turn={from:number;to:number;direction:1|-1};
const reducedMotion=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function BookReader({volume,origin,onDismiss}:{volume:Volume;origin:BookOrigin;onDismiss:(target?:string)=>void}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const book=useRef<HTMLDivElement>(null);
  const label=useRef<HTMLSpanElement>(null);
  const closing=useRef(false);
  const pending=useRef<string|undefined>(undefined);
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const turnTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const turnLock=useRef(false);
  const pageCursor=useRef(0);
  const turnAction=useRef<(direction:1|-1)=>void>(()=>{});
  const touchStart=useRef<{id:number;x:number;y:number}|null>(null);
  const [single,setSingle]=useState(false);
  const [page,setPage]=useState(0);
  const [turn,setTurn]=useState<Turn|null>(null);
  const [phase,setPhase]=useState<"opening"|"ready"|"closing">("opening");
  const perSpread=single?1:2;
  const start=single?page:Math.floor(page/2)*2;
  const end=Math.min(start+perSpread-1,volume.pages.length-1);
  const dismissRef=useRef(onDismiss);
  dismissRef.current=onDismiss;

  useLayoutEffect(()=>{
    const d=dialog.current, b=book.current;
    if(!d||!b)return;
    const mobile=window.matchMedia("(max-width: 720px)");
    setSingle(mobile.matches);
    const before=document.body.style.overflow, pad=document.body.style.paddingRight;
    const gap=window.innerWidth-document.documentElement.clientWidth;
    if(!d.open)d.showModal();
    document.body.style.overflow="hidden";
    if(gap>0)document.body.style.paddingRight=`${gap}px`;
    const rect=b.parentElement!.getBoundingClientRect();
    const startCenter=rect.left+rect.width*(mobile.matches?.5:.75);
    b.style.setProperty("--flight-x",`${origin.left+origin.width/2-startCenter}px`);
    b.style.setProperty("--flight-y",`${origin.top+origin.height/2-rect.top-rect.height/2}px`);
    b.style.setProperty("--flight-scale",String(Math.max(.16,Math.min(.62,origin.height/Math.max(1,rect.height)))));
    label.current?.focus({preventScroll:true});
    if(reducedMotion())setPhase("ready");
    else timer.current=setTimeout(()=>setPhase("ready"),1200);
    function resize(){
      setSingle(mobile.matches);
      if(turnTimer.current)clearTimeout(turnTimer.current);
      turnLock.current=false;
      setTurn(null);
    }
    let swipe=createSwipeState();
    function wheel(event:WheelEvent){
      if(!d?.open)return;
      const result=readPageSwipe(swipe,{
        deltaX:event.deltaX,deltaY:event.deltaY,deltaMode:event.deltaMode,
        at:event.timeStamp,pageSize:window.innerWidth,
        modified:event.ctrlKey||event.metaKey||event.altKey,
      });
      swipe=result.state;
      if(result.capture&&event.cancelable)event.preventDefault();
      if(result.direction!==null)turnAction.current(result.direction);
    }
    function key(event:KeyboardEvent){
      if(!d?.open||!d.contains(document.activeElement)||event.defaultPrevented||event.isComposing||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
      if(event.key!=="ArrowLeft"&&event.key!=="ArrowRight")return;
      const target=event.target;
      if(target instanceof HTMLElement && (target.isContentEditable||target.closest("input,textarea,select,[role=textbox]")))return;
      event.preventDefault();
      if(!event.repeat)turnAction.current(event.key==="ArrowRight"?1:-1);
    }
    d.addEventListener("wheel",wheel,{passive:false});
    document.addEventListener("keydown",key);
    function closeEvent(){if(d && !d.open)dismissRef.current(pending.current);}
    d.addEventListener("close",closeEvent);
    mobile.addEventListener("change",resize);
    return ()=>{
      if(timer.current)clearTimeout(timer.current);
      if(turnTimer.current)clearTimeout(turnTimer.current);
      d.removeEventListener("close",closeEvent);
      d.removeEventListener("wheel",wheel);
      document.removeEventListener("keydown",key);
      mobile.removeEventListener("change",resize);
      if(d.open)d.close();
      document.body.style.overflow=before;
      document.body.style.paddingRight=pad;
    };
  // The reader mounts for one volume and keeps its original source geometry.
  },[origin]);

  function close(target?:string) {
    if(closing.current)return;
    closing.current=true;pending.current=target;
    if(timer.current)clearTimeout(timer.current);
    if(turnTimer.current)clearTimeout(turnTimer.current);
    turnLock.current=false;
    setTurn(null);
    if(reducedMotion()||target){dialog.current?.close();return;}
    setPhase("closing");
    timer.current=setTimeout(()=>dialog.current?.close(),620);
  }
  function finishTurn(){
    if(turnTimer.current)clearTimeout(turnTimer.current);
    turnTimer.current=null;
    turnLock.current=false;
    setTurn(null);
  }
  function turnPage(direction:1|-1) {
    if(phase!=="ready"||closing.current||turnLock.current)return;
    const from=single?pageCursor.current:Math.floor(pageCursor.current/2)*2;
    const next=from+direction*perSpread;
    if(next<0||next>=volume.pages.length)return;
    // Focus cannot stay on a leaf that is about to turn away or a disabled
    // page control. Keep it inside the reader without scrolling the book.
    const focused=document.activeElement;
    if(focused instanceof HTMLElement&&focused.closest(".book-pages,.reader-page-button"))label.current?.focus({preventScroll:true});
    pageCursor.current=next;
    if(!reducedMotion()){
      turnLock.current=true;
      setTurn({from,to:next,direction});
      turnTimer.current=setTimeout(finishTurn,570);
    }
    setPage(next);
  }
  turnAction.current=turnPage;
  const indices=Array.from({length:end-start+1},(_,i)=>start+i);
  const turningFront=turn?Math.min(turn.from+(turn.direction===1&&!single?1:0),volume.pages.length-1):0;
  const turningBack=turn?Math.min(turn.to+(turn.direction===-1&&!single?1:0),volume.pages.length-1):0;

  return <dialog ref={dialog} className="book-dialog" aria-labelledby="book-reader-title" aria-describedby="reader-gesture-hint" onCancel={event=>{event.preventDefault();close();}} onClick={event=>{if(event.target===event.currentTarget)close();}}>
    <div className="book-reader-shell" data-phase={phase} style={volumeMaterial(volume)}>
      <header className="reader-toolbar">
        <span ref={label} tabIndex={-1} id="book-reader-title" className="reader-label"><small>Volume {volume.numeral} · {volume.spine}</small><strong lang="la">{volume.latin}</strong></span>
        <button className="reader-close" onClick={()=>close()}>Close volume <span aria-hidden="true">×</span></button>
      </header>
      <div className="book-perspective"
        onPointerDown={event=>{if(event.pointerType==="touch"&&event.isPrimary)touchStart.current={id:event.pointerId,x:event.clientX,y:event.clientY};}}
        onPointerCancel={()=>{touchStart.current=null;}}
        onPointerUp={event=>{
          const first=touchStart.current;
          touchStart.current=null;
          if(!first||first.id!==event.pointerId)return;
          const direction=touchPageDirection(event.clientX-first.x,event.clientY-first.y);
          if(direction!==null)turnPage(direction);
        }}>
        <div className="book-object" ref={book} data-single={single}>
          <div className="book-binding" aria-hidden="true"/>
          <div className="book-pages" inert={phase!=="ready"||!!turn}>
            {indices.map(i=><ManuscriptLeaf key={i} page={volume.pages[i]} index={i} numeral={volume.numeral} onNavigate={close}/>)}
          </div>
          <div className="physical-cover" aria-hidden="true"><div className="physical-cover-front"><BookCover volume={volume}/></div><div className="physical-cover-back"/></div>
          {turn && <div key={`${turn.from}-${turn.to}`} className={`turning-sheet turning-sheet--${turn.direction===1?"next":"prev"}`} aria-hidden="true" inert onAnimationEnd={event=>{if(event.target===event.currentTarget)finishTurn();}}>
            <div className="turn-sheet-face"><ManuscriptLeaf page={volume.pages[turningFront]} index={turningFront} numeral={volume.numeral} decorative/></div>
            <div className="turn-sheet-face turn-sheet-face--back"><ManuscriptLeaf page={volume.pages[turningBack]} index={turningBack} numeral={volume.numeral} decorative/></div>
          </div>}
        </div>
      </div>
      <nav className="reader-controls" aria-label="Manuscript pages">
        <button className="reader-page-button" aria-keyshortcuts="ArrowLeft" onClick={()=>turnPage(-1)} disabled={start===0||phase!=="ready"||!!turn}><span aria-hidden="true">←</span> Previous page</button>
        <span className="reader-pagination" aria-live="polite" aria-atomic="true">Folio {romanPage(start)}{end>start?`–${romanPage(end)}`:""} / {romanPage(volume.pages.length-1)}</span>
        <button className="reader-page-button" aria-keyshortcuts="ArrowRight" onClick={()=>turnPage(1)} disabled={end>=volume.pages.length-1||phase!=="ready"||!!turn}>Next page <span aria-hidden="true">→</span></button>
      </nav>
      <p className="reader-gesture-hint" id="reader-gesture-hint">{single?"Swipe left or right to turn a page.":"Swipe horizontally on your trackpad or use the ← / → arrow keys."}</p>
    </div>
  </dialog>;
}
