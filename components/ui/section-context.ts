"use client";

import { createItemContext } from "@/lib/createItemContext";
import type { SectionContextValue } from "./types";

const sectionContext = createItemContext<SectionContextValue>("Section");

/** Shares the heading id and tone from <Section> with <SectionHeading>, so neither needs extra props. */
export const SectionProvider = sectionContext.ItemProvider;
export const useSection = sectionContext.useItem;
