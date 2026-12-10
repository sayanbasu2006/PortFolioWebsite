import assert from "node:assert/strict";
import test from "node:test";
import { createContactHandlers } from "../src/lib/server/contact.mjs";

const letter = { name: "Sender", email: "sender@example.org", subject: "Question", message: "A question about the portfolio.", website: "" };
const config = { apiKey: "server-only", from: "Portfolio <portfolio@example.org>", to: "owner@example.org" };
const request = (input = letter, headers = {}) => new Request("https://example.org/api/contact", {
  method: "POST", headers: { "Content-Type": "application/json", Origin: "https://example.org", ...headers },
  body: JSON.stringify(input),
});

test("reports contact unavailability without attempting delivery", async () => {
  const { GET, POST } = createContactHandlers({ config: null, fetcher: () => assert.fail("must not deliver") });
  assert.deepEqual(await GET().json(), { available: false });
  assert.equal((await POST(request())).status, 503);
});

test("rejects crossed origins, bad content, spam, oversized requests and invalid input", async () => {
  const { POST } = createContactHandlers({ config, fetcher: () => assert.fail("must not deliver") });
  assert.equal((await POST(request(letter, { Origin: "https://example.net" }))).status, 403);
  assert.equal((await POST(request(letter, { "Content-Type": "text/plain" }))).status, 415);
  assert.equal((await POST(request({ ...letter, website: "spam" }))).status, 400);
  assert.equal((await POST(request({ ...letter, message: "x".repeat(17000) }))).status, 413);
  const invalid = await POST(request({ ...letter, email: "invalid" }));
  assert.equal(invalid.status, 422);
  assert.ok((await invalid.json()).fields.email);
});

test("requires a provider acknowledgement and suppresses provider errors", async () => {
  let reply = () => Response.json({ id: "message-id" });
  const attempts = [];
  const { POST } = createContactHandlers({ config, fetcher: (url, init) => {
    assert.equal(url, "https://api.resend.com/emails");
    attempts.push({ ...init, body: JSON.parse(init.body) });
    return reply();
  } });
  const accepted = await POST(request());
  assert.equal(accepted.status, 202);
  assert.deepEqual(await accepted.json(), { accepted: true });
  assert.deepEqual(attempts[0].body.to, [config.to]);
  assert.equal(attempts[0].body.reply_to, letter.email);
  assert.match(attempts[0].body.text, /Sender <sender@example.org>/);
  reply = () => Response.json({ id: " " });
  assert.equal((await POST(request())).status, 502);
  assert.equal(attempts[1].headers["Idempotency-Key"], attempts[0].headers["Idempotency-Key"]);
  reply = () => Response.json({ error: "private message" }, { status: 429 });
  assert.deepEqual(await (await POST(request())).json(), { code: "delivery-unavailable" });
  const limited = await POST(request());
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get("Retry-After"), "600");
});

test("throttles a trusted sender address across different reply addresses and recovers after the window", async () => {
  let now = 1700000000000;
  const { POST } = createContactHandlers({
    config: { ...config, trustedIpHeader: "x-client-ip" },
    now: () => now, fetcher: () => Response.json({ id: "message-id" }),
  });
  const byAddress = number => request({ ...letter, email: `sender${number}@example.org` }, { "x-client-ip": "192.0.2.10" });
  for (let i = 0; i < 3; i++) assert.equal((await POST(byAddress(i))).status, 202);
  assert.equal((await POST(byAddress(3))).status, 429);
  now += 600_000;
  assert.equal((await POST(byAddress(3))).status, 202);
});
