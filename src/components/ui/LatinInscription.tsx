/** A short Latin inscription with a readable, accessible English gloss. */
export function LatinInscription({ latin, english }: { latin: string; english: string }) {
  return <span className="latin-inscription"><span className="latin-text" lang="la">{latin}</span><span className="latin-translation">{english}</span></span>;
}
