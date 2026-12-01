import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const bakungUI = defineCollection({
  loader: glob({ base: './src/contents/bakung-ui', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.object({
      url: z.string().default(""),
      alt: z.string().default("")
    }),
    postClass: z.string().default(""),
  }),
});

const minimaxCssGuides = defineCollection({
  loader: glob({ base: './src/contents/minimax-css', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.object({
      url: z.string().default(""),
      alt: z.string().default("")
    }),
    postId: z.string().default(""),
    postClass: z.string().default(""),
  }),
});

const bakungCss = defineCollection({
  loader: glob({ base: './src/contents/bakung-css', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.object({
      url: z.string().default(""),
      alt: z.string().default("")
    }),
    postId: z.string().default(""),
    postClass: z.string().default(""),
  }),
});

const bakungCssComponents = defineCollection({
  loader: glob({ base: './src/contents/bakung-css__components', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.object({
      url: z.string().default(""),
      alt: z.string().default("")
    }),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    postId: z.string().default(""),
    postClass: z.string().default(""),
  }),
});

const bakungCssHelpers = defineCollection({
  loader: glob({ base: './src/contents/bakung-css__helpers', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.object({
      url: z.string().default(""),
      alt: z.string().default("")
    }),
    postId: z.string().default(""),
    postClass: z.string().default(""),
  }),
});

const bakungCssIcons = defineCollection({
  loader: glob({ base: './src/contents/bakung-css__icons', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.object({
      url: z.string().default(""),
      alt: z.string().default("")
    }),
    postId: z.string().default(""),
    postClass: z.string().default(""),
  }),
});

const bakungCssUtilities = defineCollection({
  loader: glob({ base: './src/contents/bakung-css__utilities', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.object({
      url: z.string().default(""),
      alt: z.string().default("")
    }),
    postId: z.string().default(""),
    postClass: z.string().default(""),
  }),
});

export const collections = { bakungUI, minimaxCssGuides, bakungCss, bakungCssComponents, bakungCssHelpers, bakungCssIcons, bakungCssUtilities };
