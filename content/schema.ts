import { z } from "zod";

export const projectTagSchema = z.enum([
  "AI",
  "Backend",
  "Full-stack",
  "Web3",
  "Research",
  "Computer Vision",
]);

/** Each project page renders one small canvas animation chosen from this set. */
export const projectEffectSchema = z.enum([
  "sql",
  "router",
  "terminal",
  "trading",
  "settlement",
  "vision",
  "text",
  "orbit",
  "pipeline",
  "outreach",
  "ledger",
]);

export const metricSchema = z.object({
  value: z.string().min(1).max(24),
  label: z.string().min(1).max(140),
});

export const projectLinkSchema = z.object({
  label: z.string().min(1).max(40),
  url: z.string().url(),
});

export const projectFrontmatterSchema = z
  .object({
    slug: z
      .string()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be kebab-case"),
    title: z.string().min(1).max(80),
    summary: z.string().min(10).max(240),
    role: z.string().min(1).max(80),
    featured: z.boolean(),
    order: z.number().int().positive(),
    tags: z.array(projectTagSchema).min(1),
    stack: z.array(z.string().min(1)).min(1),
    effect: projectEffectSchema,
    repo: z.string().url(),
    demo: z.string().url().optional(),
    video: z.string().url().optional(),
    links: z.array(projectLinkSchema).max(4).optional(),
    metrics: z.array(metricSchema).length(3),
  })
  .strict();

export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;
export type ProjectTag = z.infer<typeof projectTagSchema>;
export type ProjectEffect = z.infer<typeof projectEffectSchema>;
export type Metric = z.infer<typeof metricSchema>;
