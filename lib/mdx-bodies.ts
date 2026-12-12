import type { ComponentType } from "react";

type MdxModule = { default: ComponentType<Record<string, unknown>> };

/**
 * Static imports keep the MDX loader happy and make a missing body a build
 * error rather than a runtime 500.
 */
export const projectBodies: Record<string, () => Promise<MdxModule>> = {
  "text2sql-agent": () => import("@/content/projects/text2sql-agent.mdx"),
  "cost-quality-llm-router": () => import("@/content/projects/cost-quality-llm-router.mdx"),
  "autonomous-terminal-agent": () =>
    import("@/content/projects/autonomous-terminal-agent.mdx"),
  apextrader: () => import("@/content/projects/apextrader.mdx"),
  "sports-betting-platform": () => import("@/content/projects/sports-betting-platform.mdx"),
  "classroom-behavior-recognition": () =>
    import("@/content/projects/classroom-behavior-recognition.mdx"),
  "fake-news-bert": () => import("@/content/projects/fake-news-bert.mdx"),
  astralock: () => import("@/content/projects/astralock.mdx"),
  "hiring-desk": () => import("@/content/projects/hiring-desk.mdx"),
  "outreachpilot-java": () => import("@/content/projects/outreachpilot-java.mdx"),
  adnexus: () => import("@/content/projects/adnexus.mdx"),
};
