import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../public/assets/fonts/", import.meta.url);
const sources = JSON.parse(readFileSync(new URL("sources.json", root), "utf8"));
const styles = readFileSync(new URL("../src/app/typography.css", import.meta.url), "utf8");

test("all seven licensed Renaissance families ship as valid local WOFF2 faces", () => {
  assert.equal(new Set(sources.map(face => face.family)).size, 7);
  assert.equal(sources.length, 10);
  let total = 0;
  for (const face of sources) {
    const bytes = readFileSync(new URL(face.asset, root));
    assert.equal(bytes.subarray(0,4).toString(), "wOF2");
    assert.equal(bytes.readUInt32BE(8), bytes.length);
    assert.equal(bytes.length, face.bytes);
    assert.match(readFileSync(new URL(face.license, root), "utf8"), /SIL OPEN FONT LICENSE/i);
    assert.ok(styles.includes('/assets/fonts/' + face.asset));
    total += bytes.length;
  }
  assert.ok(total < 600 * 1024, "local font assets exceed the size budget");
});

test("font declarations remain self-hosted with swap and selective material roles", () => {
  const faces = styles.match(/@font-face\s*\{[^}]+\}/g);
  assert.equal(faces.length, sources.length);
  for (const face of faces) {
    assert.match(face, /font-display\s*:\s*swap/);
    assert.match(face, /url\("\/assets\/fonts\/[^"]+\.woff2"\)/);
  }
  assert.doesNotMatch(styles, /@import|url\(["']?https?:/);
  assert.match(styles, /\.manuscript-body\s*\{[^}]+var\(--font-manuscript\)/);
  assert.match(styles, /\.signature\s*\{[^}]+var\(--font-signature\)/);
});
