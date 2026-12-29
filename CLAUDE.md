# CLAUDE.md

## About this site
Personal portfolio for Gabriel Brueckner, a Strategic Product Designer with ~10
years of experience based in London. The site is aimed at potential clients and
employers — it needs to communicate credibility.

## Commands
- Dev server: `npm run dev` (localhost:4321)
- Build: `npm run build` (runs `astro check` first, then `astro build`)
- Preview: `npm run preview`
- Type check only: `npm run astro check`

## Stack
- Astro 5, MDX, TypeScript (strict)
- Tailwind CSS v4 via Vite plugin — no tailwind.config.js, config lives in global.css
- Motion library for scroll animations
- Font: Albert Sans, self-hosted via `@fontsource-variable/albert-sans` (imported in global.css)

## Path aliases (tsconfig.json)
- `@layouts/*` → src/layouts/
- `@components/*` → src/components/
- `@content-blocks/*` → src/components/content-blocks/
- `@utils/*` → src/utils/
- `@content/*` → src/content/
- `@ui-library` → src/components/ui-library/index.ts (named exports, no wildcard)

## Content collections (src/content.config.ts)
- `project` — MDX files in src/content/projects/, schema requires: title, slug, subtitle, tags, featured, featureImageSmall, featureImageLarge, publishDate, description. Optional: `detailImageHero` (detail page full-width image, falls back to featureImageLarge), `detailImageOverlay` (floating overlay on detail page, omit if not needed)
- `post` — MD files in src/content/posts/, schema requires: title, slug, publishDate, description, featured, author, image {url, alt}, tags
- `uiComponent` — internal, used only for /documentation pages

## Component structure
- UI primitives: import from `@ui-library` (Button, Typography, etc.)
- Content blocks: import individually from `@content-blocks/BlockName/BlockName.astro`
- Page-level components: import from `@components/ComponentName.astro`

## Typography
Type scale lives in `src/styles/global.css` — edit there, not in `Typography.astro`. The component is a thin wrapper that applies class names only. Raw markdown sections in MDX need their own `<div class="prose">` wrapper; component blocks do not.

**The scale** (one size per class on every screen, no breakpoints): `.heading-1` 48px (hero), `.heading-2` 36px (section), `.heading-3` 28px (sub-section), `.heading-4` 20px (block title, lead), `.body` 16px, `.body-s` 14px (meta text, eyebrows), `.body-xs` 12px (tags, pills). For a small label use `.body font-medium`. Classes set size, line height and weight only; colour comes from the context (`text-ink`, `text-paper`, `text-muted`, `text-muted-on-ink`), so one class works on light and dark. An eyebrow is `.body-s` plus a muted colour. No all-caps text anywhere (no `uppercase`, no `text-transform`); write labels in sentence case. Do not write raw `text-sm`/`text-lg` etc. for new text; use the named classes. Raw sizes are for deliberate one-offs only: the project-card badge (`small md:text-base`) and the phone input's `sm:text-sm/6`. These classes are plain CSS in `@layer components`, so they cannot take responsive prefixes. Rollback: git tag `pre-type-scale-v2` marks the state before this scale (18/16/14/12 body sizes, `heading1`–`heading4`, `.label`, `.caption`).

**MDX usage rule:** Use bare HTML with direct class names inside MDX — not `<Typography>`. The component adds no value in `not-prose` MDX contexts and causes wrapping bugs when content is on a new line. Use `<p class="body">`, `<h2 class="heading2">` etc. directly.

## Conventions observed in code
- Max content width: `max-w-7xl` with `px-6 lg:px-16`
- 12-column grid: `grid-cols-12` with content typically in `col-start-2 col-span-10`
- Spacing scale: `mb-16 md:mb-48` for section gaps
- Static images: import directly as Astro assets from `src/content/projects/images/` for optimisation
- Animated GIFs: can be used anywhere, but large GIFs (several MB) slow the dev server significantly. For inline MDX body use, place in `public/` and reference with a plain `<img src="/path/to/file.gif">` tag. For frontmatter fields (`featureImageSmall`/`featureImageLarge`), keep in `src/content/projects/images/` — but note frontmatter fields cannot reference files in `public/`, so if a GIF is moved to `public/` for performance, its frontmatter reference must be replaced with a static PNG.
- Custom type scale in `src/styles/global.css` via `@layer components` — use `.heading-1`–`.heading-4`, `.body`, `.body-s` and `.body-xs` for typography (see Typography). All other styling uses Tailwind utility classes directly.
- Image border radius: `rounded-xl` (12px) across all images and videos — matches project listing cards
- Hiding projects: prefix any MDX file with `_` (e.g. `_draft.mdx`) to exclude it from the content collection and all routing — the glob pattern `[^_]*` skips underscore-prefixed files

## Redesign (started 27 Dec 2026)
- A significant site redesign is in progress on the `redesign-2027` branch. `main` stays live and unchanged by it until the branch is deliberately merged.
- Brief and review are local only (gitignored): `Claude outputs/redesign-brief.md` and `Claude outputs/redesign-review.md`. Where the brief differs from this file, the brief wins.
- To see what changed and when: `git log main..redesign-2027` (commits), `git diff main...redesign-2027` (full diff). One commit per approved step; commit messages are prefixed `Redesign step N:`.
- Housekeeping: the merged `feat/section-component` branch was deleted on 27 Dec 2026 (its commit `0ddfd31` is in `main`).
- Palette tokens (`ink`, `paper`, `muted`, `muted-on-ink`) live in `@theme` in global.css; use them (e.g. `bg-ink`, `text-muted`) in new redesign work.
- Open decision: a short `outcome` frontmatter field for project cards. For now cards use `subtitle`. Revisit before the home page is released.
- When the redesign is merged, replace this section with a one-line summary and the merge date.

## Deployment
- Live site: https://geisriel.github.io
- Deploys automatically via GitHub Actions on every push to `main` (`.github/workflows/deploy.yml`)

## Content blocks reference
The reference page is at `src/content/projects/_content-blocks.mdx` (underscore-hidden from routing). To preview, temporarily rename to `content-blocks.mdx` in dev. Available blocks:
- `FeatureGrid` / `FeatureGridItem` — context/outcome cards, optional `prefix` prop for numbered steps or metrics
- `CenteredTextBlock` — centred heading + body slot, used for intros and section transitions
- `TextImageBlock` — heading + body slot + image, `imagePosition="left"|"right"`, `imageSize="default"|"medium"|"large"` (medium = ~60% image, large = ~75% image / 25% text)
- `ScrollScalingImage` — full-width image with scroll-driven scale animation, `startSize` and `endSize` props
- `StickyContentGrid` / `StickyContentGridItem` — sticky left heading column + flowing numbered items on the right
- `ThreeColumnGrid` / `TwoColumnGrid` — image grid wrappers, children passed as slot
- `Testimonial` — single quote block
- `ProjectMeta` — project summary footer bar, props: `role`, `scope`, `collaborators`, `status`. Use at the bottom of every project page.

## New project page layout (redesign, tried on Zest)
Used when a project has `projectName` in its frontmatter; other projects keep the old header and blocks until migrated.
- Frontmatter (all optional): `projectName` (H1 and home card text), `role`, `responsibilities` (list), `status`, `featureImageAlt` (alt text of the feature image, which is also the first carousel image) and `slides` (extra carousel images with `alt` and `fit: cover|contain`), `brandColor` (hex, tints the frames behind images). `title` is the second line, `subtitle` the lead, `description` the intro.
- Page template renders `ProjectHeader`, the shared `Carousel` (also used by the home page), and `ProjectLead` (facts, lead, intro). Everything after that is MDX body.
- In `src/components/projects/`: `ProjectSummary` (Challenge/Approach/Outcome text as props, each heading links to `#challenge` etc.), `ProjectSection` (`name="challenge|approach|outcome"`, from `src/data/project-sections.ts`; sets heading and anchor id, unknown names fail the build), `ProjectBlock` (title left, text right, optional image below on the `.image-tint` frame). Lead, Summary and Block share one column layout: `.project-grid` / `.project-grid-main` in `global.css` (3 equal columns, text across 2); change proportions there only.
- `ProjectMeta` now takes optional props and labels the second item "Responsibilities" (prop `responsibilities`).

## Potential future components
- `IconCard` / `IconCardGrid` — icon + heading + body cards, currently exist as raw inline divs in `src/pages/about.astro` (the 5-step process section). Could be extracted into a reusable content block for use in project MDXs — useful for tools used, process breakdowns, or feature highlights. Would complement `FeatureGrid` by adding a visual icon layer.
