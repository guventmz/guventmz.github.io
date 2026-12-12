import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const media = z.object({
  file: z.string(),
  kind: z.enum(["phone", "portrait", "video", "image"]),
  alt: z.string(),
  caption: z.string().optional(),
  sound: z.boolean().optional(),
  spec: z.string(),
});

const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    short: z.string().optional(),
    demo: z.string().optional(),
    summary: z.string(),
    status: z.string(),
    live: z.boolean().default(false),
    year: z.string(),
    story: z.object({
      problem: z.string(),
      built: z.string(),
      hard: z.string(),
      result: z.string(),
    }),
    stack: z.array(z.string()),
    figure: z.enum(["kin", "desk", "popout"]),
    layout: z.enum(["phone", "pair"]).optional(),
    media: z.array(media).default([]),
    links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
  }),
});

const experiments = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/experiments" }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    summary: z.string(),
    more: z.string().optional(),
    figure: z.enum(["distill", "triage", "fusion"]),
    stack: z.array(z.string()),
    year: z.string(),
    status: z.string(),
  }),
});

export const collections = { projects, experiments };
