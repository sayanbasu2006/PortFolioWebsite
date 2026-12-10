"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import type { Certificate, Honour } from "@/data/honours";

const CertificateViewer = dynamic(() => import("./CertificateViewer"), { ssr: false });

export function HonourPlaque({ honour }: { honour: Honour }) {
  const [selected, setSelected] = useState<Certificate | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  return <article className="honour-plaque" id={honour.id} data-inspecting={Boolean(selected)}>
    <div className="honour-plaque-engraving">
      <span className="phase4-inscription">{honour.category}</span>
      <h4>{honour.title}</h4>
      <p>{honour.detail}</p>
      {honour.certificates?.map(certificate => {
        const preview = certificate.preview ?? (certificate.kind === "image" ? certificate.source : undefined);
        return <button key={certificate.source} type="button" className="certificate-opener" aria-haspopup="dialog"
          onClick={event => {
            opener.current = event.currentTarget;
            setSelected(certificate);
          }}
        >
          {preview && <span className="certificate-thumbnail">
            <img src={preview} alt="" loading="lazy" decoding="async" />
          </span>}
          <span>Inspect {certificate.title}</span>
        </button>;
      })}
    </div>
    {selected && <CertificateViewer certificate={selected} onClose={() => {
      setSelected(null);
      requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
    }} />}
  </article>;
}
