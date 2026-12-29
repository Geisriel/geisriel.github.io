/**
 * The three sections every project page summarises and links to.
 * ProjectSummary links to `#id`, ProjectSection renders the heading and id from here,
 * so the link and the section cannot drift apart.
 */
export const PROJECT_SECTIONS = [
  { id: "challenge", label: "Challenge" },
  { id: "approach", label: "Approach" },
  { id: "outcome", label: "Outcome" },
] as const;

export type ProjectSectionId = (typeof PROJECT_SECTIONS)[number]["id"];
