"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Monogram } from "@/components/ui/Monogram";
import { emailAddress } from "@/data/closingChambers";
import { letterLimits, prepareMailDraft, validateLetter } from "@/lib/correspondence.mjs";
import type { LetterErrors, LetterField } from "@/lib/correspondence.mjs";

const fields = [
  { name: "name", label: "Sender’s name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text" },
  { name: "message", label: "Message", type: "textarea" },
] as const;

export function CorrespondenceForm() {
  const letterForm = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<LetterErrors>({});
  const [draft, setDraft] = useState<ReturnType<typeof prepareMailDraft> | null>(null);
  const [notice, setNotice] = useState("");
  const [delivery, setDelivery] = useState<boolean | null>(null);
  const [sending, setSending] = useState(false);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const form = letterForm.current;

    function checkDelivery() {
      fetch("/api/contact", { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(4500)]), cache: "no-store" })
        .then(response => response.ok ? response.json() : null)
        .then(status => { if (!controller.signal.aborted) setDelivery(status?.available === true); })
        .catch(() => { if (!controller.signal.aborted) setDelivery(false); });
    }

    if (!form || !("IntersectionObserver" in window)) {
      checkDelivery();
      return () => controller.abort();
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      checkDelivery();
    }, { rootMargin: "480px" });
    observer.observe(form);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);

  function edit(field: LetterField) {
    if (errors[field]) setErrors(previous => ({ ...previous, [field]: undefined }));
    setDraft(null);
    setAccepted(false);
    setNotice("");
  }

  async function submit(event: FormEvent<HTMLFormElement>, openEmail = false) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const checked = validateLetter({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      subject: String(data.get("subject") ?? ""),
      message: String(data.get("message") ?? ""),
    });
    setErrors(checked.errors);
    const invalid = fields.find(field => checked.errors[field.name]);
    if (invalid) {
      setNotice("Check the highlighted fields.");
      const input = form.elements.namedItem(invalid.name) as HTMLInputElement | HTMLTextAreaElement | null;
      input?.focus({ preventScroll: true });
      input?.scrollIntoView({ block: "nearest" });
      return;
    }

    setAccepted(false);
    setDraft(null);

    if (delivery && !openEmail) {
      setSending(true);
      setNotice("Submitting your letter…");
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          signal: AbortSignal.timeout(12_000),
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...checked.letter, website: String(data.get("website") ?? "") }),
        });
        const result = await response.json();
        if (response.status === 202 && result?.accepted === true) {
          setAccepted(true);
          setNotice("Your letter was accepted for delivery.");
        } else {
          if (response.status === 422 && result?.code === "validation") setErrors(result.fields);
          if (result?.code === "unconfigured") setDelivery(false);
          setNotice(response.status === 429
            ? "Too many attempts. Try again later or open an email draft."
            : "Delivery could not be confirmed. Your letter is still here.");
        }
      } catch {
        setNotice("Delivery could not be confirmed. Your letter is still here.");
      } finally {
        setSending(false);
      }
      return;
    }

    try {
      const prepared = prepareMailDraft(emailAddress, checked.letter);
      setDraft(prepared);
      setNotice("Draft prepared. Review and send it in your email app.");
      window.location.href = prepared.href;
    } catch {
      setNotice("Your email draft could not be opened. Your letter is still here.");
    }
  }

  async function copyDraft() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft.body);
      setNotice("Letter copied. Paste it into your email app.");
    } catch {
      setNotice("Copy is unavailable here. You can select the text in your letter and copy it.");
    }
  }

  return <form ref={letterForm} className="parchment-letter" method="dialog" noValidate onSubmit={event => { void submit(event, (event.nativeEvent as SubmitEvent).submitter?.id === "letter-email-draft"); }} aria-labelledby="letter-title">
    <div className="letter-heading">
      <p className="closing-kicker">Epistula Regia</p>
      <h3 id="letter-title">Write a letter</h3>
      <p id="letter-guidance">{delivery
        ? "Seal & Send submits your letter for email delivery. You can also open a draft."
        : "Open a prefilled draft and send it from your email app."}</p>
    </div>
    <div className="letter-fields">
      {fields.map(field => {
        const id = `letter-${field.name}`;
        const error = errors[field.name];
        const props = {
          id,
          name: field.name,
          required: true,
          readOnly: sending,
          maxLength: letterLimits[field.name],
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? `${id}-error` : undefined,
          onChange: () => edit(field.name),
        };
        return <div className={`letter-field letter-field--${field.name}`} key={field.name}>
          <label htmlFor={id}>{field.label}</label>
          {field.type === "textarea" ? <textarea {...props} rows={5} /> :
            <input {...props} type={field.type} autoComplete={"autoComplete" in field ? field.autoComplete : undefined} />}
          {error && <span className="letter-error" id={`${id}-error`}>{error}</span>}
        </div>;
      })}
    </div>
    <div className="letter-honeypot" aria-hidden="true" inert>
      <label htmlFor="letter-website">Leave this field blank</label>
      <input id="letter-website" name="website" autoComplete="off" tabIndex={-1} />
    </div>
    <div className="letter-dispatch">
      <button className="letter-submit" aria-describedby="letter-guidance" type="submit"
        disabled={sending || accepted || delivery === null}>{delivery === null ? "Checking delivery…" : delivery ? "SEAL & SEND" : "Open email draft"}</button>
      <div className="letter-envelope" aria-hidden="true" data-prepared={accepted}>
        <span className="envelope-paper" />
        <span className="envelope-pocket" />
        <span className="envelope-flap" />
        <span className="envelope-seal"><Monogram variant="seal" /></span>
      </div>
    </div>
    <p className="letter-status" role="status">{notice}</p>
    {delivery !== false && <div className="letter-draft-options">
      <button id="letter-email-draft" type="submit" disabled={sending}>Open in email app</button>
    </div>}
    {draft && <div className="letter-draft-options">
      <a href={draft.href}>Open draft again</a>
      <button type="button" onClick={copyDraft}>Copy letter</button>
    </div>}
  </form>;
}
