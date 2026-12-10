type ProfileMetric = {
  label: string;
  value?: string;
};

type CompetitiveProfile = {
  platform: string;
  username: string;
  href: string;
  metrics: readonly ProfileMetric[];
};

export const competitiveProfiles: readonly CompetitiveProfile[] = [
  {
    platform: "LeetCode",
    username: "sayanbasu2006",
    href: "https://leetcode.com/u/sayanbasu2006/",
    metrics: [{ label: "Problems solved" }, { label: "Current rating" }, { label: "Maximum rating" }, { label: "Contests" }, { label: "Recent activity" }],
  },
  {
    platform: "Codeforces",
    username: "Uncle_Jack07",
    href: "https://codeforces.com/profile/Uncle_Jack07",
    metrics: [{ label: "Problems solved" }, { label: "Current rating" }, { label: "Maximum rating" }, { label: "Contests" }, { label: "Recent activity" }],
  },
  {
    platform: "GitHub",
    username: "sayanbasu2006",
    href: "https://github.com/sayanbasu2006",
    metrics: [{ label: "Contribution history" }, { label: "Recent activity" }],
  },
];
