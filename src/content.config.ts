import { defineCollection, reference, z } from "astro:content";
import { glob, file } from "astro/loaders";
import { openAlexLoader } from "./loaders/openalex";
import { AUTHOR_ORCID } from "./config";

const posts = defineCollection({
  loader: glob({ pattern: "*.{md,mdx}", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    description: z.string(),
    pubDate: z.coerce.date().optional(),
    tags: z.array(z.string()),
    group: reference("groups"),
    draft: z.boolean().optional(),
  }),
});

const publications = defineCollection({
  loader: openAlexLoader({ orcidId: AUTHOR_ORCID }),
  schema: z.object({
    title: z.string(),
    authors: z.array(
      z.object({
        name: z.string(),
        orcid: z.string().nullable(),
      })
    ),
    journal: z.string().optional(),
    year: z.number(),
    doi: z.string().optional(),
  }),
});

const groups = defineCollection({
  loader: file("src/content/groups.yaml"),
  schema: z.object({
    title: z.string(),
    intro: z.string(),
    order: z.number(),
  }),
});

const notebooks = defineCollection({
  loader: file("src/content/notebooks.yaml"),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    url: z.string().url(),
    tags: z.array(z.string()).default([]),
    group: reference("groups"),
    pubDate: z.coerce.date().optional(),
    draft: z.boolean().optional(),
  }),
});

const activity = defineCollection({
  loader: file("src/content/activity.yaml"),
  schema: z.object({
    title: z.string(),
    url: z.string().url(),
    date: z.coerce.date(),
  }),
});

export const collections = { posts, notebooks, groups, publications, activity };
