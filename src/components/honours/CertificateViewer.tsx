"use client";

import { useEffect, useRef, useState } from "react";
import type { Certificate } from "@/data/honours";

export default function CertificateViewer({ certificate, onClose }: { certificate: Certificate; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(100);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const overflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  return <dialog
    ref={dialog}
    className="certificate-dialog"
    data-expanded={expanded}
    aria-labelledby="certificate-title"
    onClose={onClose}
    onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
    onKeyDown={event => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        setZoom(value => Math.min(250, value + 25));
      }
      if (event.key === "-") {
        event.preventDefault();
        setZoom(value => Math.max(50, value - 25));
      }
    }}
  >
    <div className="certificate-viewer">
      <header className="reader-toolbar">
        <h3 id="certificate-title">{certificate.title}</h3>
        <button type="button" className="reader-close" onClick={() => dialog.current?.close()}>Close <span aria-hidden="true">×</span></button>
      </header>
      <div className="certificate-actions" role="group" aria-label="Document controls">
        <button type="button" onClick={() => setZoom(value => Math.max(50, value - 25))} disabled={zoom === 50} aria-label="Zoom out">−</button>
        <button type="button" onClick={() => setZoom(100)} aria-label={`Reset zoom, currently ${zoom} percent`}>{zoom}%</button>
        <button type="button" onClick={() => setZoom(value => Math.min(250, value + 25))} disabled={zoom === 250} aria-label="Zoom in">+</button>
        <button type="button" onClick={() => setExpanded(value => !value)} aria-pressed={expanded}>{expanded ? "Exit fullscreen" : "Fullscreen"}</button>
        <a href={certificate.source} download>Download</a>
        {certificate.kind === "pdf" && <a href={certificate.source} target="_blank" rel="noreferrer">Open PDF ↗</a>}
      </div>
      <div className="certificate-stage" tabIndex={0} aria-label="Certificate preview, scroll to pan">
        {certificate.kind === "image" ?
          <img src={certificate.source} alt={certificate.title} style={{ width: `${zoom}%` }} /> :
          <iframe tabIndex={-1} title={certificate.title} src={`${certificate.source}#view=FitH`} style={{ width: `${zoom}%`, height: `${zoom}%` }} />}
      </div>
    </div>
  </dialog>;
}
