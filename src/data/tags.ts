/**
 * Single source of truth for project tags.
 * Placeholder: these are the tags currently used in the project MDX files.
 * Final tag names are still to be decided (see redesign brief).
 * To add a tag, add it here, then use it in a project's frontmatter.
 */
export const TAGS = [
  "Product Design",
  "UX",
  "Service Design",
  "Design Systems",
  "Data Visualisation",
  "Branding",
  "Conversion",
  "Fintech",
  "AgTech",
  "Dev",
  "Backend",
] as const;

export type Tag = (typeof TAGS)[number];
