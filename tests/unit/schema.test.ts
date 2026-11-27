import { describe, expect, it } from "vitest";
import { projectFrontmatterSchema } from "@/content/schema";

const valid = {
  slug: "text2sql-agent",
  title: "Local-First Text-to-SQL Agent",
  summary: "An execution-guided agent that runs on one 8 GB GPU.",
  role: "Design and evaluation",
  featured: true,
  order: 1,
  tags: ["AI", "Backend"],
  stack: ["Python", "PyTorch"],
  effect: "sql",
  repo: "https://github.com/6eyeuser/text2sql-agent",
  metrics: [
    { value: "53.51%", label: "Execution accuracy on BIRD Dev" },
    { value: "17.6x", label: "p50 latency cut" },
    { value: "99.0%", label: "Valid SQL" },
  ],
};

describe("projectFrontmatterSchema", () => {
  it("accepts a complete case study", () => {
    expect(projectFrontmatterSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a slug that is not kebab-case", () => {
    expect(
      projectFrontmatterSchema.safeParse({ ...valid, slug: "Text2SQL_Agent" }).success,
    ).toBe(false);
  });

  it("requires exactly three headline metrics", () => {
    expect(
      projectFrontmatterSchema.safeParse({ ...valid, metrics: valid.metrics.slice(0, 2) })
        .success,
    ).toBe(false);
  });

  it("rejects unknown frontmatter keys", () => {
    expect(
      projectFrontmatterSchema.safeParse({ ...valid, inventedMetric: "10x" }).success,
    ).toBe(false);
  });

  it("rejects an unknown tag", () => {
    expect(
      projectFrontmatterSchema.safeParse({ ...valid, tags: ["Blockchain"] }).success,
    ).toBe(false);
  });

  it("rejects a repository link that is not a URL", () => {
    expect(
      projectFrontmatterSchema.safeParse({ ...valid, repo: "github.com/6eyeuser" }).success,
    ).toBe(false);
  });

  it("requires a known page effect", () => {
    expect(
      projectFrontmatterSchema.safeParse({ ...valid, effect: "confetti" }).success,
    ).toBe(false);
    expect(
      projectFrontmatterSchema.safeParse({ ...valid, effect: undefined }).success,
    ).toBe(false);
  });
});
