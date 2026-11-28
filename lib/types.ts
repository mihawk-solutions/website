import type { ReactNode } from "react";

export interface ChildrenProps {
  children: ReactNode;
}

export interface ItemProviderProps<T> {
  item: T;
  children: ReactNode;
}

export type ClassValue = string | false | null | undefined;

export interface RevealOptions {
  /** Animate each child of the element instead of the element itself (lists). */
  children?: boolean;
}

/** Runs `reset` when the current batch of reveals is over (default: the next animation frame). */
export type StaggerScheduler = (reset: () => void) => void;
