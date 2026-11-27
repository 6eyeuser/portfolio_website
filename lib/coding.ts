import { unstable_cache } from "next/cache";
import {
  codechefFallback,
  codechefProfile,
  codeforcesFallback,
  codeforcesProfile,
  leetcodeFallback,
  leetcodeProfile,
  type CodeChefStats,
  type CodeforcesStats,
  type CodingStats,
  type LeetCodeStats,
  type RatingPoint,
} from "@/content/coding";

/**
 * Reads the public coding profiles on the server and caches the result for an
 * hour. Each platform is fetched independently, so one blocked profile degrades
 * to its snapshot instead of blanking the whole page.
 */

const HOUR = 60 * 60;

const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      "user-agent": USER_AGENT,
      accept: "application/json",
      ...((init?.headers as Record<string, string> | undefined) ?? {}),
    },
    next: { revalidate: HOUR },
    signal: AbortSignal.timeout(7000),
  });

  if (!response.ok) {
    throw new Error(`${new URL(url).host} responded ${response.status}`);
  }

  return (await response.json()) as T;
}

/* ------------------------------------------------------------------ */
/* LeetCode — public GraphQL endpoint                                  */
/* ------------------------------------------------------------------ */

type LeetCodeResponse = {
  data?: {
    matchedUser?: {
      submitStats?: {
        acSubmissionNum?: { difficulty: string; count: number; submissions: number }[];
      };
      profile?: { ranking: number };
    } | null;
    userContestRanking?: {
      attendedContestsCount: number;
      rating: number;
      topPercentage: number;
    } | null;
  };
};

const LEETCODE_QUERY = `query profile($username: String!) {
  matchedUser(username: $username) {
    submitStats { acSubmissionNum { difficulty count submissions } }
    profile { ranking }
  }
  userContestRanking(username: $username) {
    attendedContestsCount
    rating
    topPercentage
  }
}`;

async function loadLeetCode(): Promise<LeetCodeStats> {
  const payload = await requestJson<LeetCodeResponse>("https://leetcode.com/graphql", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      referer: leetcodeProfile.href,
      origin: "https://leetcode.com",
    },
    body: JSON.stringify({
      query: LEETCODE_QUERY,
      variables: { username: leetcodeProfile.handle },
    }),
  });

  const user = payload.data?.matchedUser;
  const counts = user?.submitStats?.acSubmissionNum;
  if (!user || !counts?.length) {
    throw new Error("LeetCode: no submission stats returned");
  }

  const countFor = (difficulty: string, field: "count" | "submissions") =>
    counts.find((entry) => entry.difficulty === difficulty)?.[field] ?? 0;

  const contests = payload.data?.userContestRanking ?? null;

  return {
    source: "live",
    solved: countFor("All", "count"),
    easy: countFor("Easy", "count"),
    medium: countFor("Medium", "count"),
    hard: countFor("Hard", "count"),
    submissions: countFor("All", "submissions"),
    contestRating: contests ? Math.round(contests.rating) : null,
    contests: contests?.attendedContestsCount ?? 0,
    topPercent: contests ? Math.round(contests.topPercentage * 10) / 10 : null,
    ranking: user.profile?.ranking ?? null,
  };
}

/* ------------------------------------------------------------------ */
/* Codeforces — official API                                           */
/* ------------------------------------------------------------------ */

type CodeforcesInfo = {
  status: string;
  result?: { rating?: number; maxRating?: number; rank?: string }[];
};

type CodeforcesRating = {
  status: string;
  result?: {
    contestName: string;
    rank: number;
    oldRating: number;
    newRating: number;
    ratingUpdateTimeSeconds: number;
  }[];
};

type CodeforcesStatus = {
  status: string;
  result?: {
    verdict?: string;
    problem: { contestId?: number; index: string; tags?: string[] };
  }[];
};

async function loadCodeforces(): Promise<CodeforcesStats> {
  const handle = codeforcesProfile.handle;
  const [info, ratingHistory, submissions] = await Promise.all([
    requestJson<CodeforcesInfo>(`https://codeforces.com/api/user.info?handles=${handle}`),
    requestJson<CodeforcesRating>(`https://codeforces.com/api/user.rating?handle=${handle}`),
    requestJson<CodeforcesStatus>(
      `https://codeforces.com/api/user.status?handle=${handle}&from=1&count=10000`,
    ),
  ]);

  const user = info.result?.[0];
  if (!user) {
    throw new Error("Codeforces: no user returned");
  }

  // Count each solved problem once, not each accepted submission.
  const solved = new Map<string, string[]>();
  for (const submission of submissions.result ?? []) {
    if (submission.verdict !== "OK") continue;
    const { contestId, index, tags } = submission.problem;
    solved.set(`${contestId ?? "?"}-${index}`, tags ?? []);
  }

  const topicCounts = new Map<string, number>();
  for (const tags of solved.values()) {
    for (const tag of tags) {
      topicCounts.set(tag, (topicCounts.get(tag) ?? 0) + 1);
    }
  }

  const history: RatingPoint[] = (ratingHistory.result ?? []).map((entry) => ({
    name: entry.contestName,
    rank: entry.rank,
    delta: entry.newRating - entry.oldRating,
    rating: entry.newRating,
    at: new Date(entry.ratingUpdateTimeSeconds * 1000).toISOString().slice(0, 10),
  }));

  return {
    source: "live",
    rating: user.rating ?? null,
    maxRating: user.maxRating ?? null,
    rank: user.rank ?? "unrated",
    solved: solved.size,
    contests: history.length,
    bestRank: history.length ? Math.min(...history.map((entry) => entry.rank)) : null,
    topics: [...topicCounts.entries()]
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6),
    history: history.slice(-6),
  };
}

/* ------------------------------------------------------------------ */
/* CodeChef — no public API, so read the public profile page           */
/* ------------------------------------------------------------------ */

async function loadCodeChef(): Promise<CodeChefStats> {
  const response = await fetch(codechefProfile.href, {
    headers: { "user-agent": USER_AGENT, accept: "text/html" },
    next: { revalidate: HOUR },
    signal: AbortSignal.timeout(7000),
  });

  if (!response.ok) {
    throw new Error(`CodeChef responded ${response.status}`);
  }

  const html = await response.text();

  // One rating block per rating type: overall first, then the DSA track. The
  // DSA number carries a provisional-rating tooltip, so strip tags before
  // reading the digits.
  const blocks = [...html.matchAll(/<div class="rating-number">([\s\S]*?)<\/div>/g)].map(
    (match) => {
      const text = (match[1] ?? "").replace(/<[^>]*>/g, " ");
      const digits = text.match(/[0-9]{2,5}/)?.[0];
      return digits ? Number(digits) : null;
    },
  );

  const solvedMatch = html.match(/Total Problems Solved:\s*([0-9]+)/);
  const contestMatch = html.match(/Contests\s*\(([0-9]+)\)/);

  if (blocks.length === 0 && !solvedMatch) {
    throw new Error("CodeChef: profile markup changed");
  }

  const overall = blocks[0] ?? null;
  const dsa = blocks[1] ?? null;
  const rating = overall ?? dsa;

  return {
    source: "live",
    label: overall !== null ? "CodeChef rating" : "DSA Monday rating · provisional",
    rating,
    solved: Number(solvedMatch?.[1] ?? 0),
    contests: Number(contestMatch?.[1] ?? 0),
  };
}

/* ------------------------------------------------------------------ */

const pick = <T>(result: PromiseSettledResult<T>, fallback: T): T =>
  result.status === "fulfilled" ? result.value : fallback;

async function loadCodingStats(): Promise<CodingStats> {
  const [leetcode, codeforces, codechef] = await Promise.allSettled([
    loadLeetCode(),
    loadCodeforces(),
    loadCodeChef(),
  ]);

  return {
    leetcode: pick(leetcode, leetcodeFallback),
    codeforces: pick(codeforces, codeforcesFallback),
    codechef: pick(codechef, codechefFallback),
  };
}

export const getCodingStats = unstable_cache(loadCodingStats, ["coding-stats"], {
  revalidate: HOUR,
});
