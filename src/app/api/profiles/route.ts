import { competitiveProfiles } from "@/data/competitiveProfiles";
import { boundedSetting, makeProfileFeeds } from "@/lib/server/profile-feeds.mjs";

export const runtime = "nodejs";
export const maxDuration = 30;

const handle = (platform: string) => competitiveProfiles.find(profile => profile.platform === platform)!.username;
const getProfiles = makeProfileFeeds({
  githubUser: handle("GitHub"),
  codeforcesHandle: handle("Codeforces"),
  githubToken: process.env.GITHUB_TOKEN?.trim() || undefined,
  ttlMs: 1000 * boundedSetting(process.env.PROFILE_CACHE_SECONDS, 1800, 60, 86400),
  staleMs: 1000 * boundedSetting(process.env.PROFILE_STALE_SECONDS, 86400, 0, 604800),
  timeoutMs: boundedSetting(process.env.PROFILE_TIMEOUT_MS, 4500, 1000, 7000),
});

export async function GET() {
  return Response.json(await getProfiles(), { headers: { "Cache-Control": "no-store" } });
}
