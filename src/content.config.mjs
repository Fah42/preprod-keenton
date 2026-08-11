import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    date: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Keenton'),
    category: z.string(),
    expertise: z.enum([
      'informatique-entreprise',
      'hebergement-cloud',
      'infogerance',
      'cybersecurite',
      'devops',
      'automatisation-ia',
      'microsoft-365',
    ]),
    tags: z.array(z.string()).default([]),
    image: image().optional(),
    imageAlt: z.string().optional(),
    readTime: z.number().int().positive().optional(),
    legacyUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const cta = z.object({ label: z.string(), href: z.string() });
const contentColumn = z.object({ title: z.string(), items: z.array(z.string()) });
const conceptDetail = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  eyebrow: z.string(),
  title: z.string(),
  introduction: z.string(),
  flow: z.array(z.string()).length(3),
  sections: z.array(z.object({ title: z.string(), text: z.string() })),
  checkpoints: z.array(z.string()),
  callout: z.string(),
});
const compactConceptDetail = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  size: z.enum(['default', 'mini', 'micro']).default('default'),
  effect: z.enum(['page', 'tooltip']).default('page'),
  eyebrow: z.string(),
  title: z.string(),
  introduction: z.string(),
  facts: z.array(z.object({ label: z.string(), value: z.string() })).length(3),
});
const serviceItem = z.object({
  title: z.string(),
  subtitle: z.string().optional(),
  text: z.string(),
  icon: z.string().optional(),
  madeInFrance: z.boolean().default(false),
  help: z.string().optional(),
  detail: conceptDetail.optional(),
  compactDetail: compactConceptDetail.optional(),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/services' }),
  schema: z.object({
    description: z.string(),
    seoTitle: z.string(),
    hero: z.object({
      eyebrow: z.string(),
      title: z.string(),
      titleAccent: z.string(),
      subtitle: z.string(),
      image: z.object({ src: z.string(), alt: z.string() }).optional(),
      visualSize: z.enum(['default', 'large']).default('default'),
      primaryCta: cta,
      secondaryCta: cta,
    }),
    sections: z.array(
      z.object({
        title: z.string(),
        body: z.string(),
        icon: z.string().optional(),
        image: z.object({ src: z.string(), alt: z.string() }).optional(),
        imageSize: z.enum(['default', 'compact']).default('default'),
        type: z.enum(['split', 'capabilities', 'process', 'decision', 'spotlight', 'checklist', 'mosaic']).default('split'),
        eyebrow: z.string().optional(),
        items: z.array(serviceItem).default([]),
        cta: cta.optional(),
        variant: z.enum(['simple', 'list', 'tiles', 'callout', 'metrics', 'steps', 'comparison', 'quote']).optional(),
        points: z.array(z.string()).optional(),
        stats: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
        columns: z.array(contentColumn).optional(),
        layout: z.enum(['four', 'six', 'nine']).optional(),
        itemsDisplay: z.enum(['cards', 'checklist']).default('cards'),
        technologyTitle: z.string().optional(),
        technologyDescription: z.string().optional(),
        technologyDisplay: z.enum(['inline', 'tiles']).default('inline'),
        technologyPlacement: z.enum(['before', 'after']).default('after'),
        cloudProvidersTitle: z.string().optional(),
        cloudProvidersDescription: z.string().optional(),
        technologies: z.array(z.object({
          name: z.string(),
          role: z.string(),
          icon: z.string(),
        })).default([]),
      })
    ),
  }),
});

export const collections = { blog, services };
