import { z, defineCollection } from "astro:content";
import { glob } from "astro/loaders";

const projectCollection = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/projects",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      slug: z.string(),
      subtitle: z.string(),
      // New case study layout: when `projectName` is set the page uses it.
      // projectName = short name (H1 and home card), title = second line, subtitle = lead, description = intro.
      projectName: z.string().optional(),
      // Brand colour (hex). Tints the background behind contained slides.
      brandColor: z.string().optional(),
      role: z.string().optional(),
      responsibilities: z.array(z.string()).optional(),
      status: z.string().optional(),
      slides: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
            fit: z.enum(["cover", "contain"]).default("cover"),
          }),
        )
        .optional(),
      tags: z.array(z.string()),
      featured: z.boolean(),
      featureImageSmall: image(),
      featureImageLarge: image(),
      // Alt text for featureImageLarge; it is also the first image of the project page carousel
      featureImageAlt: z.string().optional(),
      detailImageHero: image().optional(),
      detailImageOverlay: image().optional(),
      headerLayout: z.enum(["centered", "imageLeft"]).optional().default("centered"),
      company: z.string().optional(),
      companyLogo: image().optional(),
      comingSoon: z.boolean().optional().default(false),
      publishDate: z.date(),
      description: z.string(),
    }),
});

const postCollection = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    publishDate: z.date(),
    description: z.string(),
    featured: z.boolean(),
    author: z.string(),
    image: z.object({
      url: z.string(),
      alt: z.string(),
    }),
    tags: z.array(z.string()),
  }),
});

/*
  Used to build the documentation for the UI Library
*/
const uiComponentCollection = defineCollection({
  loader: glob({
    pattern: "**/documentation.mdx",
    base: "./src/components/ui-library",
  }),
  schema: z.object({
    // id: z.string(),
    title: z.string(),
    category: z.string(),
  }),
});

export const collections = {
  project: projectCollection,
  post: postCollection,
  uiComponent: uiComponentCollection,
};
