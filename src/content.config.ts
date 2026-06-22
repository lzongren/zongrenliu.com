import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const url = z.url();

const writing = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/writing",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publicationDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    canonicalUrl: url.optional(),
    tags: z.array(z.string()).default([]),
    series: z.string().optional(),
    coverImage: z.string().optional(),
    repositoryUrl: url.optional(),
    installationUrl: url.optional(),
    projectStatusUrl: url.optional(),
    datasetUrl: url.optional(),
  }),
});

const research = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/research",
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(["Planned", "In progress", "Published", "Archived"]),
    topic: z.string(),
    focus: z.array(z.string()).default([]),
    startDate: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional(),
    researchQuestions: z.array(z.string()).default([]),
    methodology: z.array(z.string()).default([]),
    results: z.array(z.string()).default([]),
    limitations: z.array(z.string()).default([]),
    relatedCodeRepository: url.optional(),
    dataset: url.optional(),
    interactiveDemo: url.optional(),
    relatedArticles: z.array(z.string()).default([]),
    citation: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = {
  writing,
  research,
};
