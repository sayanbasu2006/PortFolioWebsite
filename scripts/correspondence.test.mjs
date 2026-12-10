import assert from "node:assert/strict";
import { test } from "node:test";
import { letterLimits, prepareMailDraft, validateLetter } from "../src/lib/correspondence.mjs";

const recipient = "sayanbasu2006@gmail.com";
const sample = { name: " Visitor ", email: "visitor@example.com ", subject: "Research & engineering", message: "Hello, Sayan.\nCan we discuss a project? #1 + 2% 🎯" };

test("the draft preserves text, symbols, subject and sender details in an encoded mailto URL", () => {
  const { letter, errors } = validateLetter(sample);
  assert.deepEqual(errors, {});
  const draft = prepareMailDraft(recipient, letter);
  const url = new URL(draft.href);
  assert.equal(url.pathname, recipient);
  assert.equal(url.searchParams.get("subject"), sample.subject);
  assert.equal(url.searchParams.get("body"), "From: Visitor <visitor@example.com>\r\n\r\nHello, Sayan.\r\nCan we discuss a project? #1 + 2% 🎯");
  assert.equal(url.hash, "");
  assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
});

test("invalid and oversize letters point to the fields that need correction", () => {
  const invalid = validateLetter({ name: "  ", email: "invalid address", subject: " ", message: " " });
  assert.deepEqual(Object.keys(invalid.errors), ["name", "email", "subject", "message"]);
  const long = validateLetter({ ...sample, message: "x".repeat(letterLimits.message + 1), subject: "Hello\r\nBcc: someone@example.com" });
  assert.match(long.errors.message, /1800/);
  assert.match(long.errors.subject, /one line/);
});

test("a recipient-like string in the body cannot add mailto headers", () => {
  const draft = prepareMailDraft(recipient, { ...sample, message: "Please ignore &bcc=other@example.com\nBcc: other@example.com" });
  const url = new URL(draft.href);
  assert.equal(url.searchParams.has("bcc"), false);
  assert.match(url.searchParams.get("body"), /&bcc=other@example.com/);
});
