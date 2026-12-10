"use client";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import type { Volume } from "@/data/skills";
import { volumes } from "@/data/skills";
import { BookSpine, volumeMaterial } from "./BookArt";
import type { BookOrigin } from "./BookReader";
import { Flourish } from "@/components/ui/Flourish";

const BookReader = dynamic(() => import("./BookReader").then(module => module.BookReader), { ssr: false });

export function RoyalBookshelf() {
  const [selected,setSelected]=useState<{volume:Volume;origin:BookOrigin}|null>(null);
  const opener=useRef<HTMLButtonElement|null>(null);
  function open(volume:Volume,button:HTMLButtonElement) {
    opener.current=button;
    const rect=button.getBoundingClientRect();
    setSelected({volume,origin:{left:rect.left,top:rect.top,width:rect.width,height:rect.height}});
  }
  function dismiss(target?:string) {
    setSelected(null);
    requestAnimationFrame(()=>{
      if(target){
        const el=document.getElementById(target);
        if(el){
          try{window.history.pushState(null,"",`#${target}`);}catch{}
          el.scrollIntoView({block:"start",behavior:"instant"});
          const heading=el.querySelector<HTMLElement>("h2,h3");
          if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
        }
      } else opener.current?.focus({preventScroll:true});
    });
  }
  return <div id="royal-bookshelf" className="library-shelf-section">
    <div className="shelf-intro">
      <h3>The Living Bookshelf</h3>
      <p>Choose a volume to explore my skills and related projects.</p>
    </div>
    <div className="royal-bookshelf">
      <div className="shelf-crown"><Flourish/><span lang="la">Bibliotheca Regia</span><Flourish/></div>
      <div className="shelf-recess">
        <div className="shelf-books">
          {volumes.map(volume=><div className="book-slot" key={volume.slug}>
            <button className="volume-spine" style={volumeMaterial(volume)} data-selected={selected?.volume.slug===volume.slug} aria-label={`Open Volume ${volume.numeral}: ${volume.title}`} aria-haspopup="dialog" onClick={event=>open(volume,event.currentTarget)}>
              <BookSpine volume={volume}/>
            </button>
          </div>)}
        </div>
      </div>
      <div className="shelf-plinth" aria-hidden="true" />
    </div>
    {selected && <BookReader key={selected.volume.slug} volume={selected.volume} origin={selected.origin} onDismiss={dismiss}/>}
  </div>;
}
