import type { CSSProperties } from "react";
import type { Volume } from "@/data/skills";
import { Monogram } from "@/components/ui/Monogram";
import { Flourish } from "@/components/ui/Flourish";

export const volumeMaterial=(v:Volume)=>({"--leather":v.leather,"--leather-edge":v.edge,"--book-metal":v.gold,"--book-height":String(v.height/100)} as CSSProperties);

export function BookSpine({volume}:{volume:Volume}) {
  return <>
    <span className="spine-rib spine-rib--top" aria-hidden="true"/>
    <span className="spine-top" aria-hidden="true"><span>VOL.</span><strong>{volume.numeral}</strong></span>
    <span className="spine-tooling" aria-hidden="true">✧</span>
    <span className="spine-title"><span className="spine-title-long">{volume.spine}</span><span className="spine-title-short">{volume.slug==="intelligence"?"AI":volume.slug==="foundations"?"CS Core":volume.slug==="instruments"?"Tools":volume.spine}</span></span>
    <span className="spine-symbol" aria-hidden="true">{volume.symbol}</span>
    <Monogram className="spine-monogram"/>
    <span className="spine-latin" lang="la">{volume.latin}</span>
    <span className="spine-bottom" aria-hidden="true">SB</span>
    <span className="spine-rib spine-rib--bottom" aria-hidden="true"/>
  </>;
}

export function BookCover({volume}:{volume:Volume}) {
  return <div className="cover-art" style={volumeMaterial(volume)} aria-hidden="true">
    <div className="cover-gilt-border"/>
    <span className="cover-volume">Volume {volume.numeral}</span>
    <Monogram className="cover-emblem"/>
    <Flourish className="cover-flourish"/>
    <span className="cover-latin" lang="la">{volume.latin}</span>
    <span className="cover-english">{volume.title}</span>
    <span className="cover-stamp">Bibliotheca Regia · SB</span>
  </div>;
}
