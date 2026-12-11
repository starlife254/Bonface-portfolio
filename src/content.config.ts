import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const profile = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/profile' }),
  schema: z.object({
    name: z.string(),
    title: z.string(),
    tagline: z.string(),
    email: z.string(),
    phone: z.string(),
    location: z.string(),
    github: z.string(),
    tiktok: z.string(),
    instagram: z.string(),
    photo: z.string(),
    bio: z.string(),
    availability: z.string(),
    languages: z.string(),
    interests: z.string(),
    lastUpdated: z.string(),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    order: z.number(),
    role: z.string(),
    company: z.string(),
    startDate: z.string(),
    endDate: z.string(),
    current: z.boolean().default(false),
    description: z.string(),
  }),
});

const education = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/education' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    institution: z.string(),
    period: z.string(),
    description: z.string().optional(),
  }),
});

const skills = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/skills' }),
  schema: z.object({
    groups: z.array(z.object({
      label: z.string(),
      items: z.array(z.string()),
    })),
  }),
});

const referees = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/referees' }),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    role: z.string(),
    phone: z.string(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    items: z.array(z.object({
      name: z.string(),
      description: z.string(),
      repo: z.string().optional(),
      demo: z.string().optional(),
      tech: z.array(z.string()),
    })),
    stats: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })),
  }),
});

export const collections = { profile, experience, education, skills, referees, projects };
