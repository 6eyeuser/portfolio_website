/**
 * Competitive-programming profiles and the numbers they last reported.
 *
 * The page reads these live (see `lib/coding.ts`); the snapshots below only
 * stand in when a platform cannot be reached, so the page never renders blank.
 * Values captured on 27 November 2026.
 */

export type StatsSource = "live" | "snapshot";

export type LeetCodeStats = {
  source: StatsSource;
  solved: number;
  easy: number;
  medium: number;
  hard: number;
  submissions: number;
  contestRating: number | null;
  contests: number;
  topPercent: number | null;
  ranking: number | null;
};

export type RatingPoint = {
  name: string;
  rank: number;
  delta: number;
  rating: number;
  at: string;
};

export type CodeforcesStats = {
  source: StatsSource;
  rating: number | null;
  maxRating: number | null;
  rank: string;
  solved: number;
  contests: number;
  bestRank: number | null;
  topics: { tag: string; count: number }[];
  history: RatingPoint[];
};

export type CodeChefStats = {
  source: StatsSource;
  label: string;
  rating: number | null;
  solved: number;
  contests: number;
};

export type CodingStats = {
  leetcode: LeetCodeStats;
  codeforces: CodeforcesStats;
  codechef: CodeChefStats;
};

export const leetcodeProfile = {
  platform: "LeetCode",
  handle: "kartik26044",
  href: "https://leetcode.com/u/kartik26044/",
  note: "Daily practice and weekly contests",
} as const;

export const codeforcesProfile = {
  platform: "Codeforces",
  handle: "Kartikn_Yadav",
  href: "https://codeforces.com/profile/Kartikn_Yadav",
  note: "Rated Div. 2 and Div. 3 rounds",
} as const;

export const codechefProfile = {
  platform: "CodeChef",
  handle: "angel_whisk_95",
  href: "https://www.codechef.com/users/angel_whisk_95",
  note: "Rated DSA Monday contests",
} as const;

export const leetcodeFallback: LeetCodeStats = {
  source: "snapshot",
  solved: 485,
  easy: 134,
  medium: 271,
  hard: 80,
  submissions: 664,
  contestRating: 1494,
  contests: 10,
  topPercent: 46.7,
  ranking: 233595,
};

export const codeforcesFallback: CodeforcesStats = {
  source: "snapshot",
  rating: 901,
  maxRating: 1005,
  rank: "newbie",
  solved: 9,
  contests: 7,
  bestRank: 7535,
  topics: [
    { tag: "math", count: 5 },
    { tag: "greedy", count: 4 },
    { tag: "implementation", count: 4 },
    { tag: "sortings", count: 1 },
    { tag: "brute force", count: 1 },
    { tag: "strings", count: 1 },
  ],
  history: [
    { name: "Educational Codeforces Round 183", rank: 10793, delta: 80, rating: 1005, at: "2025-10-06" },
    { name: "Codeforces Round 1058", rank: 11488, delta: -7, rating: 998, at: "2025-10-12" },
    { name: "WorldQuant Round 1", rank: 7535, delta: -97, rating: 901, at: "2026-10-17" },
  ],
};

export const codechefFallback: CodeChefStats = {
  source: "snapshot",
  label: "DSA Monday rating · provisional",
  rating: 1294,
  solved: 4,
  contests: 0,
};
