import type { Metadata } from "next";
import Link from "next/link";
import { BarFigure } from "@/components/data-viz";
import { RatingTrace } from "@/components/rating-trace";
import { codechefProfile, codeforcesProfile, leetcodeProfile } from "@/content/coding";
import { getCodingStats } from "@/lib/coding";

export const metadata: Metadata = {
  title: "Coding profile",
  description:
    "Kartik Kumar's data structures and competitive programming record, read from LeetCode, Codeforces and CodeChef: problems solved by difficulty, contest ratings and rating history.",
  alternates: { canonical: "/coding" },
};

// Re-render hourly; `lib/coding.ts` caches the upstream reads for the same hour.
export const revalidate = 3600;

const number = new Intl.NumberFormat("en-US");

function Stat({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="font-mono tabular-nums">
        {value}
        {note ? <span className="text-muted"> {note}</span> : null}
      </dd>
    </div>
  );
}

function Card({
  platform,
  handle,
  href,
  headline,
  caption,
  rows,
  footer,
}: {
  platform: string;
  handle: string;
  href: string;
  headline: string;
  caption: string;
  rows: { label: string; value: string; note?: string }[];
  footer?: string;
}) {
  return (
    <article data-reveal className="ambient-card">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-medium">{platform}</h2>
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[0.625rem] text-muted transition-colors duration-200 hover:text-accent"
        >
          @{handle} ↗
        </a>
      </div>

      <p className="mt-6 flex items-baseline gap-2">
        <span className="font-mono text-2xl tabular-nums">{headline}</span>
      </p>
      <p className="mt-1 text-xs text-muted">{caption}</p>

      <dl className="mt-6 space-y-2 border-t border-line pt-4 text-xs">
        {rows.map((row) => (
          <Stat key={row.label} label={row.label} value={row.value} note={row.note} />
        ))}
      </dl>

      {footer ? (
        <p className="mt-4 border-t border-line pt-3 font-mono text-[0.625rem] leading-relaxed text-muted">
          {footer}
        </p>
      ) : null}
    </article>
  );
}

export default async function CodingPage() {
  const { leetcode, codeforces, codechef } = await getCodingStats();

  const platforms = [
    { name: leetcodeProfile.platform, source: leetcode.source },
    { name: codeforcesProfile.platform, source: codeforces.source },
    { name: codechefProfile.platform, source: codechef.source },
  ];
  const live = platforms.filter((entry) => entry.source === "live").map((entry) => entry.name);
  const cached = platforms
    .filter((entry) => entry.source === "snapshot")
    .map((entry) => entry.name);

  const recent = [...codeforces.history].reverse().slice(0, 5);
  const topics = codeforces.topics.slice(0, 4);

  return (
    <div className="page-container py-16 sm:py-24">
      <p className="mono-label">Coding profile</p>
      <h1 className="mt-4 max-w-3xl text-2xl font-semibold sm:text-3xl">
        Data structures &amp; competitive programming
      </h1>
      <p className="mt-5 max-w-[68ch] text-base text-muted">
        Practice and rated contests, read from the profiles themselves rather than typed in
        here. LeetCode counts accepted problems by difficulty; Codeforces counts rated rounds
        and the tags behind the problems solved; CodeChef carries the DSA track.
      </p>

      <p className="mt-4 font-mono text-[0.625rem] uppercase tracking-widest text-muted">
        {live.length === platforms.length
          ? `Live · ${live.join(" · ")}`
          : live.length === 0
            ? "Build-time snapshot"
            : `Live · ${live.join(", ")} — snapshot · ${cached.join(", ")}`}
      </p>

      <div className="mt-10 grid gap-3 md:grid-cols-3">
        <Card
          platform={leetcodeProfile.platform}
          handle={leetcodeProfile.handle}
          href={leetcodeProfile.href}
          headline={number.format(leetcode.solved)}
          caption="problems solved"
          rows={[
            { label: "Easy", value: number.format(leetcode.easy) },
            { label: "Medium", value: number.format(leetcode.medium) },
            { label: "Hard", value: number.format(leetcode.hard) },
            {
              label: "Contest rating",
              value: leetcode.contestRating ? number.format(leetcode.contestRating) : "—",
              note: leetcode.contests ? `· ${leetcode.contests} contests` : undefined,
            },
            {
              label: "Global rank",
              value: leetcode.ranking ? `#${number.format(leetcode.ranking)}` : "—",
            },
          ]}
          footer={leetcodeProfile.note}
        />

        <Card
          platform={codeforcesProfile.platform}
          handle={codeforcesProfile.handle}
          href={codeforcesProfile.href}
          headline={codeforces.rating ? number.format(codeforces.rating) : "—"}
          caption={`rating · ${codeforces.rank}`}
          rows={[
            {
              label: "Peak rating",
              value: codeforces.maxRating ? number.format(codeforces.maxRating) : "—",
            },
            { label: "Rated contests", value: number.format(codeforces.contests) },
            { label: "Problems solved", value: number.format(codeforces.solved) },
            {
              label: "Best rank",
              value: codeforces.bestRank ? `#${number.format(codeforces.bestRank)}` : "—",
            },
          ]}
          footer={
            topics.length
              ? `Strongest tags · ${topics.map((topic) => topic.tag).join(" · ")}`
              : undefined
          }
        />

        <Card
          platform={codechefProfile.platform}
          handle={codechefProfile.handle}
          href={codechefProfile.href}
          headline={codechef.rating ? number.format(codechef.rating) : "—"}
          caption={codechef.label}
          rows={[
            { label: "Problems solved", value: number.format(codechef.solved) },
            { label: "Rated contests", value: number.format(codechef.contests) },
          ]}
          footer={codechefProfile.note}
        />
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <BarFigure
          caption="LeetCode · accepted problems by difficulty"
          unit=""
          max={leetcode.solved}
          rows={[
            {
              label: "Easy",
              value: leetcode.easy,
              display: `${number.format(leetcode.easy)} of ${number.format(leetcode.solved)}`,
            },
            {
              label: "Medium",
              value: leetcode.medium,
              display: `${number.format(leetcode.medium)} of ${number.format(leetcode.solved)}`,
            },
            {
              label: "Hard",
              value: leetcode.hard,
              display: `${number.format(leetcode.hard)} of ${number.format(leetcode.solved)}`,
            },
          ]}
        />

        <div>
          <RatingTrace points={codeforces.history} label="Codeforces · rating by rated round" />

          {recent.length ? (
            <table className="mt-6 w-full border-collapse text-left text-xs">
              <caption className="mono-label text-left">Recent rounds</caption>
              <thead>
                <tr className="border-b border-line font-mono text-[0.625rem] uppercase tracking-widest text-muted">
                  <th scope="col" className="py-2 font-normal">
                    Round
                  </th>
                  <th scope="col" className="py-2 text-right font-normal">
                    Rank
                  </th>
                  <th scope="col" className="py-2 text-right font-normal">
                    Δ
                  </th>
                </tr>
              </thead>
              <tbody>
                {recent.map((round) => (
                  <tr key={`${round.at}-${round.name}`} className="border-b border-line/70">
                    <td className="max-w-[24ch] truncate py-2 pr-4 text-muted">{round.name}</td>
                    <td className="py-2 text-right font-mono tabular-nums">
                      {number.format(round.rank)}
                    </td>
                    <td
                      className={`py-2 text-right font-mono tabular-nums ${
                        round.delta >= 0 ? "text-accent" : "text-muted"
                      }`}
                    >
                      {round.delta >= 0 ? "+" : ""}
                      {round.delta}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : null}
        </div>
      </div>

      <div className="mt-14 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-8 text-sm">
        <a href={leetcodeProfile.href} target="_blank" rel="noreferrer" className="link">
          LeetCode
        </a>
        <a href={codeforcesProfile.href} target="_blank" rel="noreferrer" className="link">
          Codeforces
        </a>
        <a href={codechefProfile.href} target="_blank" rel="noreferrer" className="link">
          CodeChef
        </a>
        <Link href="/projects" className="link ml-auto">
          Case studies
        </Link>
      </div>
    </div>
  );
}
