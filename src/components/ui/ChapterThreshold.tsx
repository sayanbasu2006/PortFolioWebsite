import { Flourish } from "./Flourish";
import { LatinInscription } from "./LatinInscription";

type Props = {
  numeral: string;
  title: string;
  titleId: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  inscription?: string;
  translation?: string;
  target: string;
  action: string;
  theme: "library" | "research" | "honours" | "arena" | "garden" | "correspondence";
};

export function ChapterThreshold(props: Props) {
  return <header className={`chapter-threshold chapter-threshold--${props.theme}`}>
    <picture className="chapter-plate">
      <source media="(max-width: 640px)" srcSet={props.image.replace(".webp", "-compact.webp")} />
      <img src={props.image} alt={props.imageAlt} width={1182} height={664} loading="lazy" decoding="async" />
    </picture>
    <div className="chapter-atmosphere" aria-hidden="true" />
    <div className="chapter-border" aria-hidden="true" />
    <div className="chapter-threshold-inner">
      <p className="chapter-overline">Chapter {props.numeral}</p>
      <Flourish className="chapter-flourish" />
      <h2 id={props.titleId}>{props.title}</h2>
      {props.subtitle && <p className="chapter-subtitle-large">{props.subtitle}</p>}
      {props.inscription && props.translation && <LatinInscription latin={props.inscription} english={props.translation} />}
      <a className="chapter-action" href={props.target}>{props.action} <span aria-hidden="true">↓</span></a>
    </div>
  </header>;
}
