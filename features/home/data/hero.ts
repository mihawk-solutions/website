import type { CodeLineItem } from "../types";
import { sectionHref } from "./sections";
import { isSectionVisible } from "./visibility";

export const HERO_PRIMARY_HREF = sectionHref("contact");

/** Points at Selected Work, so it is null (and the button is omitted) while that section is hidden. */
export const HERO_SECONDARY_HREF: string | null = isSectionVisible("work") ? sectionHref("work") : null;

/** Pill labels come from messages: `hero.capabilities.<id>`. */
export const CAPABILITY_IDS = ["web", "mobile", "saas", "erp-crm", "cloud"] as const;

/** The code card is code, so it is intentionally not translated (it always renders left-to-right). */
export const CODE_FILE_NAME = "mihawk.config.ts";

export const CODE_LINES: CodeLineItem[] = [
  { id: "l1", tokens: [{ text: "// your next product, defined", tone: "comment" }] },
  {
    id: "l2",
    tokens: [
      { text: "export const", tone: "keyword" },
      { text: " project = {", tone: "plain" },
    ],
  },
  {
    id: "l3",
    tokens: [
      { text: "  client: ", tone: "plain" },
      { text: '"you"', tone: "string" },
      { text: ",", tone: "plain" },
    ],
  },
  {
    id: "l4",
    tokens: [
      { text: "  platforms: [", tone: "plain" },
      { text: '"web"', tone: "string" },
      { text: ", ", tone: "plain" },
      { text: '"ios"', tone: "string" },
      { text: ", ", tone: "plain" },
      { text: '"android"', tone: "string" },
      { text: "],", tone: "plain" },
    ],
  },
  {
    id: "l5",
    tokens: [
      { text: "  languages: [", tone: "plain" },
      { text: '"en"', tone: "string" },
      { text: ", ", tone: "plain" },
      { text: '"ar"', tone: "string" },
      { text: "],", tone: "plain" },
    ],
  },
  {
    id: "l6",
    tokens: [
      { text: "  design: ", tone: "plain" },
      { text: '"pixel-perfect"', tone: "string" },
      { text: ",", tone: "plain" },
    ],
  },
  {
    id: "l7",
    tokens: [
      { text: "  hosting: ", tone: "plain" },
      { text: '"managed"', tone: "string" },
      { text: ",", tone: "plain" },
    ],
  },
  {
    id: "l8",
    tokens: [
      { text: "  support: ", tone: "plain" },
      { text: "true", tone: "keyword" },
      { text: ",", tone: "plain" },
    ],
  },
  { id: "l9", tokens: [{ text: "};", tone: "plain" }] },
];
