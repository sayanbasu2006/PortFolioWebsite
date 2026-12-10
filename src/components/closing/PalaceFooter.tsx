import { contactLinks } from "@/data/closingChambers";
import { identity } from "@/data/identity";
import { Flourish } from "@/components/ui/Flourish";
import { Monogram } from "@/components/ui/Monogram";

export function PalaceFooter() {
  return <footer className="final-chamber" id="final-chamber">
    <Monogram />
    <p className="final-house-name">The House of Basu</p>
    <p className="final-motto" lang="la">{identity.motto}</p>
    <Flourish />
    <p className="final-inscription"><span lang="la">Ad maiora.</span> <span>Towards greater things.</span></p>
    <nav aria-label="Closing links">
      {contactLinks.filter(link => link.label !== "Instagram").map(link => <a href={link.href} key={link.label}>{link.label}</a>)}
      <a href="/chapters">Chapter index</a>
      <a href="/resume">Résumé</a>
      <a href="#royal-decree">Back to top <span aria-hidden="true">↑</span></a>
    </nav>
    <small>© 2026 {identity.name}</small>
  </footer>;
}
