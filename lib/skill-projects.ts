import { skills } from "@/content/profile";
import { getProjects } from "@/lib/projects";
import type { ProjectFrontmatter } from "@/content/schema";

/**
 * Skills are free-text labels; projects declare a `stack`. A skill is matched
 * against a project when the skill's leading technology term appears as a token
 * in one of that project's stack entries — so "Java" never matches
 * "JavaScript", and "SQL" still finds the SQLite and PostgreSQL entries.
 */

const STOPWORDS = new Set(["js", "api", "apis", "and", "or", "of", "the"]);

const ALIASES: Record<string, string[]> = {
  sql: ["sqlite", "postgresql"],
  react: ["next"],
  hybrid: ["bm25", "retrieval", "dense", "rrf"],
  yolov8: ["yolo11", "tensorrt"],
  deepgram: ["nova-2"],
  asp: ["net"],
};

function tokens(value: string): string[] {
  return value
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .split(/[^a-z0-9+#_-]+/)
    .filter((token) => token.length > 0 && !/^[0-9]+$/.test(token));
}

function leadToken(item: string): string | null {
  return tokens(item).find((token) => !STOPWORDS.has(token)) ?? null;
}

export function skillSlug(item: string): string {
  return item
    .toLowerCase()
    .replace(/\+/g, "-plus")
    .replace(/#/g, "-sharp")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type SkillEntry = { item: string; slug: string; group: string };

export function skillEntries(): SkillEntry[] {
  const entries = new Map<string, SkillEntry>();

  for (const group of skills) {
    for (const item of group.items) {
      const slug = skillSlug(item);
      if (!entries.has(slug)) {
        entries.set(slug, { item, slug, group: group.label });
      }
    }
  }

  return [...entries.values()];
}

export function getSkillEntry(slug: string): SkillEntry | undefined {
  return skillEntries().find((entry) => entry.slug === slug);
}

export function projectsForSkill(item: string): ProjectFrontmatter[] {
  const lead = leadToken(item);
  if (!lead) return [];

  const wanted = new Set([lead, ...(ALIASES[lead] ?? [])]);

  return getProjects().filter((project) =>
    project.stack.some((entry) => tokens(entry).some((token) => wanted.has(token))),
  );
}
