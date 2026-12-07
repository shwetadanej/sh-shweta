import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.url() });

/** Global site settings: name, roles, contact details, socials. One entry with id "main". */
const site = defineCollection({
  loader: file('src/content/site.json'),
  schema: z.object({
    name: z.string(),
    title: z.string(),
    description: z.string(),
    roles: z.array(z.string()).min(1),
    email: z.email(),
    location: z.string().optional(),
    availability: z.object({ open: z.boolean(), label: z.string() }),
    socials: z.array(link),
    footerNote: z.string().optional(),
    nav: z.array(z.object({ label: z.string(), href: z.string() })),
    /** Small interface strings, kept here so all copy is editable in one place. */
    ui: z.object({
      skip: z.string(),
      themeToLight: z.string(),
      themeToDark: z.string(),
      backToTop: z.string(),
      notFoundTitle: z.string(),
      notFoundBody: z.string(),
      notFoundCta: z.string(),
      client: z.string(),
      year: z.string(),
      role: z.string(),
      stack: z.string(),
      outcome: z.string(),
      visit: z.string(),
      source: z.string(),
      previous: z.string(),
      next: z.string(),
      allWork: z.string(),
    }),
  }),
});

/** One Markdown file per project. The body is the case study. */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string(),
      year: z.number().int(),
      role: z.string(),
      stack: z.array(z.string()).default([]),
      summary: z.string().max(220),
      outcome: z.string().optional(),
      url: z.url().optional(),
      repo: z.url().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }),
});

/** Page copy (home, work, about, contact). Shared fields + optional page-specific ones. */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      eyebrow: z.string().optional(),
      heading: z.string().optional(),
      lede: z.string().optional(),
      cta: z.object({ label: z.string(), href: z.string() }).optional(),
      sections: z.record(z.string(), z.string()).default({}),
      tools: z.array(z.string()).optional(),
      playingWith: z.array(z.string()).optional(),
      portrait: image().optional(),
      portraitAlt: z.string().optional(),
    }),
});

/** What I offer. */
const services = defineCollection({
  loader: file('src/content/services.json'),
  schema: z.object({
    title: z.string(),
    blurb: z.string(),
    points: z.array(z.string()).default([]),
    order: z.number().default(0),
  }),
});

/** Career timeline for the About page. */
const experience = defineCollection({
  loader: file('src/content/experience.json'),
  schema: z.object({
    period: z.string(),
    title: z.string(),
    org: z.string(),
    note: z.string().optional(),
    order: z.number().default(0),
  }),
});

export const collections = { site, projects, pages, services, experience };
