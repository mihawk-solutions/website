import type { EngagementDef } from "../types";

/** Tags, titles and descriptions come from messages: `engagement.plans.<id>`. */
export const ENGAGEMENT_PLANS: EngagementDef[] = [
  { id: "custom-build", featured: false },
  { id: "monthly-care", featured: true },
  { id: "subscription", featured: false },
];
