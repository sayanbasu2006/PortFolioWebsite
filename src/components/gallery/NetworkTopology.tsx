"use client";
import { useState } from "react";

const segments = [
  { name: "Admin", side: "left", row: 0, description: "Logical segment for administration." },
  { name: "Student", side: "left", row: 1, description: "Logical segment for student connectivity." },
  { name: "IoT", side: "left", row: 2, description: "Logical segment for Internet of Things devices." },
  { name: "Server", side: "right", row: 0, description: "Logical segment for server traffic." },
  { name: "Management", side: "right", row: 1, description: "Logical segment for network management." },
  { name: "Guest", side: "right", row: 2, description: "Logical segment for guest connectivity." },
] as const;

export function NetworkTopology() {
  const [selected, setSelected] = useState<(typeof segments)[number]["name"]>("Admin");
  const segment = segments.find(item => item.name === selected)!;
  return <div className="network-topology">
    <p className="diagram-overline">Aeronet <span aria-hidden="true">·</span> Interactive logical topology</p>
    <div className="topology-map" role="group" aria-label="Conceptual router-on-a-stick and six VLANs">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="topology-lines" aria-hidden="true">
        <circle cx="50" cy="50" r="33" className="topology-orbit"/>
        <path d="M50 15 V52" className="topology-trunk"/>
        {segments.map(item => {
          const x = item.side === "left" ? 16 : 84;
          const bend = item.side === "left" ? 31 : 69;
          const y = 25 + item.row * 30;
          return <path key={item.name} className={item.name === selected ? "topology-route topology-route--active" : "topology-route"} d={`M50 53 H${bend} V${y} H${x}`}/>;
        })}
      </svg>
      <div className="topology-router"><span>Router</span><small>Inter-VLAN</small></div>
      <span className="topology-trunk-label">802.1Q<br/>trunk</span>
      <div className="topology-switch"><span>Switch</span><small>VLAN segments</small></div>
      {segments.map(item => <button type="button" key={item.name}
        className={`topology-node topology-node--${item.side}`}
        style={{ top: `${25 + item.row * 30}%` }}
        aria-pressed={selected === item.name}
        onClick={() => setSelected(item.name)}><span>{item.name}</span><small>VLAN</small></button>)}
    </div>
    <div className="topology-caption" aria-live="polite">
      <strong>{segment.name} VLAN</strong>
      <p>{segment.description} Highlighted path shows the logical connection through the switch and tagged trunk to the router.</p>
    </div>
    <p className="diagram-note">Conceptual view of the documented six segments; addresses, VLAN IDs and device configurations are intentionally not inferred.</p>
  </div>;
}
