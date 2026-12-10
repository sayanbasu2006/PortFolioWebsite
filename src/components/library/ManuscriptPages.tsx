import type { ManuscriptPage } from "@/data/skills";
import { romanPage } from "@/data/skills";
import { Flourish } from "@/components/ui/Flourish";

export function ManuscriptLeaf({page,index,numeral,onNavigate,decorative=false}:{page:ManuscriptPage;index:number;numeral:string;onNavigate?:(target:string)=>void;decorative?:boolean}) {
  return <article className="book-leaf" aria-label={decorative?undefined:`Page ${romanPage(index)} — ${page.title}`}>
    <div className="leaf-frame" aria-hidden="true"/>
    <div className="leaf-header"><span>Vol. {numeral}</span><span>Bibliotheca Regia</span></div>
    <span className="leaf-kicker">{page.kicker}</span>
    <h3>{page.title}</h3>
    <Flourish className="leaf-flourish"/>
    <p className="leaf-prose">{page.prose}</p>
    <ul className="leaf-topics">{page.topics.map(topic=><li key={topic}>{topic}</li>)}</ul>
    {!!page.links?.length && <div className="leaf-references"><span>References &amp; exhibits</span>{page.links.map(link=>
      decorative ? <span key={link.href}>{link.label}</span> : <a key={link.href} href={link.href} target={link.href.startsWith("https:")?"_blank":undefined} rel={link.href.startsWith("https:")?"noreferrer":undefined} onClick={event=>{if(link.href.startsWith("#")&&onNavigate){event.preventDefault();onNavigate(link.href.slice(1));}}}>{link.label} <span aria-hidden="true">↗</span></a>
    )}</div>}
    <span className="leaf-number" aria-hidden="true">{romanPage(index)}</span>
  </article>;
}
