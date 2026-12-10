export type Resource<T> = { data: T | null; updatedAt: string | null; stale: boolean; reason: string | null };
export type RatingPoint = { id: number; name: string; date: string; rank: number; rating: number; change: number };
export type ProfileSnapshot = {
  github: {
    account: Resource<{ publicRepositories: number }>;
    repositories: Resource<{ name: string; href: string; description: string; language: string; stars: number; fork: boolean }[]>;
    activity: Resource<{ name: string; action: string; date: string }[]>;
  };
  codeforces: {
    user: Resource<{ rating: number | null; maximumRating: number | null; rank: string | null }>;
    ratingHistory: Resource<RatingPoint[]>;
    submissions: Resource<{ sampled: number; accepted: number; uniqueSolved: number; unmappedAccepted: number; recent: { id: number; date: string; name: string; href: string | null }[] }>;
  };
};
export function boundedSetting(value: string | undefined, fallback: number, min: number, max: number): number;
export function makeProfileFeeds(options: {
  githubUser: string; codeforcesHandle: string; githubToken?: string; fetcher?: typeof fetch; now?: () => number;
  ttlMs?: number; staleMs?: number; timeoutMs?: number; codeforcesSpacingMs?: number;
}): () => Promise<ProfileSnapshot>;
