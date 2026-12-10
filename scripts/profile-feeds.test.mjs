import assert from "node:assert/strict";
import test from "node:test";
import { makeProfileFeeds } from "../src/lib/server/profile-feeds.mjs";

const contest = (contestId, ratingUpdateTimeSeconds, oldRating, newRating) => ({
  contestId, contestName: `Round ${contestId}`, ratingUpdateTimeSeconds, oldRating, newRating, rank: 43,
});
const submission = (id, index, verdict) => ({
  id, creationTimeSeconds: 1700000100 + id, problem: { contestId: 8, index, name: index }, verdict,
});
const codeforces = result => Response.json({ status: "OK", result });

function fixture(override = () => undefined, options = {}) {
  let now = 1700000200000;
  const calls = [];
  const get = makeProfileFeeds({
    githubUser: "octo", codeforcesHandle: "coder", now: () => now, ttlMs: 60_000, staleMs: 600_000,
    codeforcesSpacingMs: 0, ...options,
    fetcher(url, settings) {
      const path = new URL(url).pathname;
      calls.push(path);
      const custom = override(path, settings);
      if (custom) return custom;
      if (path === "/users/octo") return Response.json({ login: "Octo", public_repos: 0 });
      if (path.endsWith("/repos")) return Response.json([
        { name: "project", fork: false, stargazers_count: 2, language: "Python", description: "A project" },
        { name: "forked-project", fork: true, stargazers_count: 0 },
      ]);
      if (path.endsWith("/public")) return Response.json([{ type: "PushEvent", repo: { name: "octo/project" }, created_at: "2026-12-09T13:00:00Z" }]);
      if (path.endsWith("user.info")) return codeforces([{ handle: "Coder", rating: 1150, maxRating: 1200, rank: "newbie" }]);
      if (path.endsWith("user.rating")) return codeforces([
        contest(2, 1700000090, 1200, 1150), contest(1, 1700000010, 0, 1200),
      ]);
      return codeforces([submission(9, "A", "OK"), submission(8, "A", "OK"), submission(7, "B", "WRONG_ANSWER"), submission(6, "C", "OK")]);
    },
  });
  return { get, calls, advance: ms => { now += ms; } };
}

test("validates and shares provider requests, preserves zero, and distinguishes accepted from unique", async () => {
  const { get, calls } = fixture((path, { headers }) => {
    if (path.startsWith("/users")) assert.equal(headers.Authorization, "Bearer server-only");
    else assert.equal(headers.Authorization, undefined);
  }, { githubToken: "server-only" });
  const [first, second] = await Promise.all([get(), get()]);
  assert.deepEqual(first, second);
  assert.equal(calls.length, 6);
  assert.equal(first.github.account.data.publicRepositories, 0);
  assert.deepEqual(first.github.repositories.data.map(repo => repo.name), ["project"]);
  assert.equal(first.github.activity.data[0].action, "Pushed changes");
  assert.deepEqual(first.codeforces.ratingHistory.data.map(point => point.rating), [1200, 1150]);
  assert.equal(first.codeforces.submissions.data.accepted, 3);
  assert.equal(first.codeforces.submissions.data.uniqueSolved, 2);
  await get();
  assert.equal(calls.length, 6);
});

test("keeps stale values during a GitHub limit window and independently updates Codeforces", async () => {
  let limited = false;
  const { get, advance, calls } = fixture(path => {
    if (limited && path === "/users/octo") return new Response(null, { status: 429, headers: { "Retry-After": "180" } });
  });
  const original = await get();
  limited = true;
  advance(61000);
  const refreshed = await get();
  assert.deepEqual(refreshed.github.account.data, original.github.account.data);
  assert.equal(refreshed.github.account.updatedAt, original.github.account.updatedAt);
  assert.equal(refreshed.github.account.reason, "rate-limited");
  assert.equal(refreshed.github.account.stale, true);
  assert.notEqual(refreshed.codeforces.user.updatedAt, original.codeforces.user.updatedAt);
  advance(75000);
  await get();
  assert.equal(calls.filter(path => path === "/users/octo").length, 2);
  advance(650000);
  assert.equal((await get()).github.account.data, null);
});

test("handles an abort, rejects malformed ratings, and holds other Codeforces requests after a limit", async () => {
  const timedOut = fixture(path => {
    if (path === "/users/octo") throw new DOMException("timed out", "TimeoutError");
    if (path.endsWith("user.rating")) return codeforces([{ contestId: 2, newRating: "900" }]);
  });
  const failed = await timedOut.get();
  assert.equal(failed.github.account.reason, "timeout");
  assert.equal(failed.codeforces.ratingHistory.reason, "invalid-response");
  assert.equal(failed.codeforces.user.data.maximumRating, 1200);
  const limited = fixture(path => {
    if (path.endsWith("user.info")) return Response.json({ status: "FAILED", comment: "Call limit exceeded" });
  });
  const snapshot = await limited.get();
  assert.equal(snapshot.codeforces.submissions.reason, "rate-limited");
  assert.equal(limited.calls.filter(path => path.startsWith("/api")).length, 1);
});
