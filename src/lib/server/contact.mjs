import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { validateLetter } from "../correspondence.mjs";

const BODY_LIMIT = 16_384;
const WINDOW = 10 * 60_000;
const noCache = { "Cache-Control": "no-store" };
const fields = ["name", "email", "subject", "message"];

function respond(body, status = 200, headers = {}) {
  return Response.json(body, { status, headers: { ...noCache, ...headers } });
}

async function readPayload(request) {
  const length = request.headers.get("content-length");
  if (length !== null && Number(length) > BODY_LIMIT) throw new RangeError();
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let text = "";
  try {
    for (;;) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > BODY_LIMIT) throw new RangeError();
      text += decoder.decode(chunk.value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    if (size > BODY_LIMIT) void reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

export function createContactHandlers({ config, fetcher = fetch, now = Date.now, timeoutMs = 7000 }) {
  const hits = new Map();
  const digest = input => createHmac("sha256", config.apiKey).update(input).digest("hex");

  function throttle(keys) {
    const time = now();
    for (const [key, entry] of hits) if (time >= entry.until) hits.delete(key);
    const scoped = [["global", 16], ...keys.map(key => [key, 3])];
    const limited = scoped.map(([key, limit]) => {
      const entry = hits.get(key);
      return entry && entry.count >= limit ? entry.until - time : 0;
    });
    const delay = Math.max(...limited);
    if (delay > 0) return Math.ceil(delay / 1000);
    for (const [key] of scoped) {
      const entry = hits.get(key) ?? { count: 0, until: time + WINDOW };
      entry.count++;
      hits.set(key, entry);
    }
    return 0;
  }

  function GET() {
    return respond({ available: Boolean(config) });
  }

  async function POST(request) {
    if (!config) return respond({ code: "unconfigured" }, 503);
    const origin = request.headers.get("origin");
    const siteOrigin = config.origin ?? new URL(request.url).origin;
    if (request.headers.get("sec-fetch-site") === "cross-site" || (origin && origin !== siteOrigin)) {
      return respond({ code: "invalid-request" }, 403);
    }
    if (request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json") {
      return respond({ code: "invalid-request" }, 415);
    }

    let input;
    try {
      input = await readPayload(request);
    } catch (error) {
      return respond({ code: "invalid-request" }, error instanceof RangeError ? 413 : 400);
    }
    if (!input || typeof input !== "object" || input.website !== "" || !fields.every(field => typeof input[field] === "string")) {
      return respond({ code: "invalid-request" }, 400);
    }
    const { letter, errors } = validateLetter(input);
    if (Object.keys(errors).length > 0) return respond({ code: "validation", fields: errors }, 422);

    const sender = digest(`sender:${letter.email.toLowerCase()}`);
    const address = config.trustedIpHeader ? request.headers.get(config.trustedIpHeader)?.trim() : null;
    const keys = address && isIP(address) ? [sender, digest(`ip:${address}`)] : [sender];
    const delay = throttle(keys);
    if (delay) return respond({ code: "rate-limited" }, 429, { "Retry-After": String(delay) });

    try {
      const response = await fetcher("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${config.apiKey}`,
          "Content-Type": "application/json",
          "Idempotency-Key": `basu-contact/${digest(JSON.stringify(letter))}`,
        },
        body: JSON.stringify({
          from: config.from, to: [config.to], reply_to: letter.email,
          subject: letter.subject,
          text: `From: ${letter.name} <${letter.email}>\n\n${letter.message}`,
        }),
        signal: AbortSignal.timeout(timeoutMs),
        cache: "no-store",
        redirect: "error",
      });
      if (!response.ok) return respond({ code: "delivery-unavailable" }, 502);
      const accepted = await response.json();
      if (typeof accepted?.id !== "string" || accepted.id.trim() === "") {
        return respond({ code: "delivery-unavailable" }, 502);
      }
      return respond({ accepted: true }, 202);
    } catch {
      return respond({ code: "delivery-unavailable" }, 502);
    }
  }

  return { GET, POST };
}
