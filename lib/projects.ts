import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { projectFrontmatterSchema, type ProjectFrontmatter } from "@/content/schema";

const projectsDirectory = path.join(process.cwd(), "content", "projects");

/**
 * Reads every case study and validates its frontmatter. A bad file fails the
 * build instead of rendering broken metadata.
 */
export function getProjects(): ProjectFrontmatter[] {
  const files = fs
    .readdirSync(projectsDirectory)
    .filter((file) => file.endsWith(".mdx"))
    .sort();

  const projects = files.map((file) => {
    const raw = fs.readFileSync(path.join(projectsDirectory, file), "utf8");
    const parsed = projectFrontmatterSchema.safeParse(matter(raw).data);

    if (!parsed.success) {
      throw new Error(
        `Invalid frontmatter in content/projects/${file}:\n${parsed.error.issues
          .map((issue) => `  - ${issue.path.join(".") || "(root)"}: ${issue.message}`)
          .join("\n")}`,
      );
    }

    if (`${parsed.data.slug}.mdx` !== file) {
      throw new Error(
        `content/projects/${file}: slug "${parsed.data.slug}" must match the filename.`,
      );
    }

    return parsed.data;
  });

  const orders = new Set(projects.map((project) => project.order));
  if (orders.size !== projects.length) {
    throw new Error("content/projects: two case studies share the same order value.");
  }

  return projects.sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): ProjectFrontmatter[] {
  return getProjects().filter((project) => project.featured);
}

export function getProject(slug: string): ProjectFrontmatter | undefined {
  return getProjects().find((project) => project.slug === slug);
}
