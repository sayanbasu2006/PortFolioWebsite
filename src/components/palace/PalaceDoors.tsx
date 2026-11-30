export function PalaceDoors() {
  return <div className="door-assembly" aria-hidden="true">
    <div className="door-recess"/>
    <div className="door-leaf door-leaf--left">
      <div className="door-face"/>
      <div className="door-edge"/>
    </div>
    <div className="door-leaf door-leaf--right">
      <div className="door-face"/>
      <div className="door-edge"/>
    </div>
    <div className="door-light"/>
  </div>;
}
