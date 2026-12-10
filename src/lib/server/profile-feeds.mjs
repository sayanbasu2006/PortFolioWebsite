const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const SUBMISSION_LIMIT = 500;
const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
const whole = value => Number.isSafeInteger(value) && value >= 0;
const label = (value, max = 180) => typeof value === "string" ? value.trim().slice(0, max) : "";
const iso = value => {
  const time = typeof value === "string" ? Date.parse(value) : NaN;
  return Number.isFinite(time) ? new Date(time).toISOString() : null;
};
const fromSeconds = value => whole(value) && value <= 8_640_000_000_000 ? new Date(value * 1000).toISOString() : null;

export function boundedSetting(value, fallback, min, max) {
  const number = value === undefined || value === "" ? fallback : Number(value);
  return Number.isFinite(number) ? Math.max(min, Math.min(max, Math.trunc(number))) : fallback;
}

class FeedError extends Error {
  constructor(reason, retryMs = 0) {
    super(reason);
    this.reason = reason;
    this.retryMs = retryMs;
  }
}

function retryDelay(response, now) {
  const header = response.headers.get("retry-after");
  const explicit = header === null ? NaN : /^\d+$/.test(header) ? Number(header) * 1000 : Date.parse(header) - now;
  const reset = response.headers.get("x-ratelimit-reset");
  const limits = [explicit, reset === null ? NaN : Number(reset) * 1000 - now].filter(Number.isFinite);
  return limits.length ? Math.max(MINUTE, ...limits) : MINUTE * 5;
}

export function makeProfileFeeds({
  githubUser, codeforcesHandle, githubToken, fetcher = fetch, now = Date.now,
  ttlMs = 30 * MINUTE, staleMs = DAY, timeoutMs = 4500, codeforcesSpacingMs = 2100,
}) {
  const cache = new Map();
  let codeforcesQueue = Promise.resolve();
  let codeforcesNext = 0;
  let codeforcesBlocked = 0;

  async function getJson(url, headers) {
    const signal = AbortSignal.timeout(timeoutMs);
    try {
      const response = await fetcher(url, { headers, signal, cache: "no-store", redirect: "error" });
      if (response.status === 429 || (response.status === 403 &&
        (response.headers.has("retry-after") || response.headers.get("x-ratelimit-remaining") === "0"))) {
        throw new FeedError("rate-limited", retryDelay(response, now()));
      }
      if (!response.ok) throw new FeedError("unavailable");
      return await response.json();
    } catch (error) {
      if (signal.aborted || error?.name === "TimeoutError") throw new FeedError("timeout");
      if (error instanceof SyntaxError) throw new FeedError("invalid-response");
      throw error;
    }
  }

  function cached(key, load) {
    const entry = cache.get(key) ?? { data: null, saved: null, retryAt: 0, reason: null, pending: null };
    cache.set(key, entry);
    function read(stale = false) {
      const usable = entry.saved !== null && now() - entry.saved < ttlMs + staleMs;
      return {
        data: usable ? entry.data : null,
        updatedAt: usable ? new Date(entry.saved).toISOString() : null,
        stale: usable && stale,
        reason: stale ? entry.reason : null,
      };
    }
    if (entry.saved !== null && now() - entry.saved < ttlMs) return Promise.resolve(read());
    if (entry.pending) return entry.pending;
    if (now() < entry.retryAt) return Promise.resolve(read(true));
    entry.pending = Promise.resolve().then(load).then(data => {
      entry.data = data;
      entry.saved = now();
      entry.retryAt = 0;
      entry.reason = null;
      return read();
    }).catch(error => {
      entry.reason = error instanceof FeedError ? error.reason : "unavailable";
      entry.retryAt = now() + Math.max(MINUTE, error instanceof FeedError ? error.retryMs : 0);
      return read(true);
    }).finally(() => { entry.pending = null; });
    return entry.pending;
  }

  const githubHeaders = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
  if (githubToken) githubHeaders.Authorization = `Bearer ${githubToken}`;
  const githubRoot = `https://api.github.com/users/${encodeURIComponent(githubUser)}`;
  function github(key, suffix, parse) {
    return cached(`gh-${key}`, async () => parse(await getJson(githubRoot + suffix, githubHeaders), githubUser));
  }

  function codeforces(key, method, parameters, parse) {
    return cached(`cf-${key}`, () => {
      const task = codeforcesQueue.then(async () => {
        if (now() < codeforcesBlocked) throw new FeedError("rate-limited", codeforcesBlocked - now());
        const wait = codeforcesNext - now();
        if (wait > 0) await new Promise(resolve => setTimeout(resolve, wait));
        codeforcesNext = now() + codeforcesSpacingMs;
        try {
          const value = await getJson(`https://codeforces.com/api/${method}?${new URLSearchParams(parameters)}`, { Accept: "application/json" });
          if (value?.status === "FAILED" && /limit/i.test(value.comment ?? "")) throw new FeedError("rate-limited", MINUTE);
          if (value?.status !== "OK" || !Array.isArray(value.result)) throw new FeedError("invalid-response");
          return parse(value.result, codeforcesHandle);
        } catch (error) {
          if (error instanceof FeedError && error.reason === "rate-limited") codeforcesBlocked = now() + error.retryMs;
          throw error;
        }
      });
      codeforcesQueue = task.then(() => {}, () => {});
      return task;
    });
  }

  return async function getProfiles() {
    const [account, repositories, activity, user, ratingHistory, submissions] = await Promise.all([
      github("account", "", parseGitHubAccount),
      github("repositories", "/repos?type=owner&sort=pushed&per_page=50", parseGitHubRepositories),
      github("events", "/events/public?per_page=15", parseGitHubEvents),
      codeforces("user", "user.info", { handles: codeforcesHandle }, parseCodeforcesUser),
      codeforces("rating", "user.rating", { handle: codeforcesHandle }, parseRatingHistory),
      codeforces("submissions", "user.status", { handle: codeforcesHandle, from: 1, count: SUBMISSION_LIMIT }, parseSubmissions),
    ]);
    return { github: { account, repositories, activity }, codeforces: { user, ratingHistory, submissions } };
  };
}

const invalid = () => { throw new FeedError("invalid-response"); };

function validatedList(list, parse) {
  if (!Array.isArray(list)) return invalid();
  const entries = list.map(parse);
  if (entries.some(value => value === null)) return invalid();
  return entries;
}

function parseGitHubAccount(value, user) {
  if (label(value?.login).toLowerCase() !== user.toLowerCase() || !whole(value?.public_repos)) return invalid();
  return { publicRepositories: value.public_repos };
}

function parseGitHubRepositories(value, user) {
  const entries = validatedList(value, repository => {
    const name = label(repository?.name);
    if (!name || !whole(repository?.stargazers_count) || typeof repository.fork !== "boolean") return null;
    return {
      name,
      href: `https://github.com/${encodeURIComponent(user)}/${encodeURIComponent(name)}`,
      description: label(repository.description, 260),
      language: label(repository.language, 60),
      stars: repository.stargazers_count,
      fork: repository.fork,
    };
  });
  return entries.filter(repository => !repository.fork).slice(0, 5);
}

const eventLabels = {
  PushEvent: "Pushed changes", PullRequestEvent: "Pull request activity", IssuesEvent: "Issue activity",
  IssueCommentEvent: "Commented on a discussion", CreateEvent: "Created a repository or ref",
  ReleaseEvent: "Release activity", ForkEvent: "Forked a repository",
};

function parseGitHubEvents(value) {
  return validatedList(value, event => {
    const date = iso(event?.created_at);
    const name = label(event?.repo?.name);
    const type = label(event?.type);
    if (!date || !name || !type) return null;
    return { date, name, action: Object.hasOwn(eventLabels, type) ? eventLabels[type] : "Public activity" };
  }).slice(0, 5);
}

function parseCodeforcesUser(values, handle) {
  const value = values[0];
  if (label(value?.handle).toLowerCase() !== handle.toLowerCase()) return invalid();
  if ((value.rating !== undefined && !whole(value.rating)) || (value.maxRating !== undefined && !whole(value.maxRating))) return invalid();
  return { rating: value.rating ?? null, maximumRating: value.maxRating ?? null, rank: label(value.rank) || null };
}

function parseRatingHistory(values) {
  return validatedList(values, contest => {
    const date = fromSeconds(contest?.ratingUpdateTimeSeconds);
    if (!date || !whole(contest.contestId) || !whole(contest.newRating) || !whole(contest.oldRating) || !whole(contest.rank)) return null;
    return { id: contest.contestId, name: label(contest.contestName), date, rank: contest.rank, rating: contest.newRating, change: contest.newRating - contest.oldRating };
  }).sort((a, b) => a.date.localeCompare(b.date));
}

function parseSubmissions(values) {
  const accepted = validatedList(values, submission => {
    const date = fromSeconds(submission?.creationTimeSeconds);
    if (!date || !whole(submission.id) || !isObject(submission.problem)) return null;
    const problem = submission.problem;
    const contestId = problem.contestId ?? submission.contestId;
    const index = label(problem.index, 16);
    const problemset = label(problem.problemsetName, 40);
    const key = index && (whole(contestId) ? `${contestId}:${index}` : problemset ? `${problemset}:${index}` : null);
    return {
      id: submission.id, date, name: label(problem.name) || index, index, key,
      accepted: submission.verdict === "OK",
      href: whole(contestId) && index ? `https://codeforces.com/contest/${contestId}/problem/${encodeURIComponent(index)}` : null,
    };
  }).filter(submission => submission.accepted);
  return {
    sampled: values.length,
    accepted: accepted.length,
    uniqueSolved: new Set(accepted.flatMap(submission => submission.key ? [submission.key] : [])).size,
    unmappedAccepted: accepted.filter(submission => !submission.key).length,
    recent: accepted.slice(0, 5).map(({ id, date, name, href }) => ({ id, date, name, href })),
  };
}
