import type { ServiceDef } from "../types";

/** Titles and descriptions come from messages: `services.items.<id>`. Tags are code-style labels. */
export const SERVICES: ServiceDef[] = [
  { id: "web", icon: "web", tag: "/web", tone: "light" },
  { id: "mobile", icon: "mobile", tag: "/mobile", tone: "light" },
  { id: "systems", icon: "systems", tag: "/systems", tone: "light" },
  { id: "design", icon: "design", tag: "/design", tone: "light" },
  { id: "cloud", icon: "cloud", tag: "/cloud", tone: "light" },
  { id: "support", icon: "support", tag: "/support", tone: "dark" },
];
