export function ScrollRoller({ lower = false }: { lower?: boolean }) {
 return <div className={`scroll-roller ${lower ? "scroll-roller--lower" : "scroll-roller--upper"}`} aria-hidden="true">
  <span className="roller-finial roller-finial--left"/>
  <span className="roller-cap roller-cap--left"/>
  <span className="roller-cylinder"><span className="roller-paper-wrap"/></span>
  <span className="roller-cap roller-cap--right"/>
  <span className="roller-finial roller-finial--right"/>
 </div>;
}
