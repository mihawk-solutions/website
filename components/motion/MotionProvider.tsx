"use client";

import { LazyMotion, MotionConfig, domAnimation, useReducedMotion } from "motion/react";
import { MOTION } from "@/config/motion";
import type { ChildrenProps } from "@/lib/types";

/**
 * Loads Motion's lightweight feature set once (LazyMotion + the small `m` components; roughly 20 KB gzipped
 * with the feature set loaded up front, far less than the full library) and sets
 * the shared timing. When the visitor prefers reduced motion every Motion animation is skipped
 * entirely (values are set instantly), not just the transforms.
 */
export function MotionProvider({ children }: ChildrenProps) {
  const reduceMotion = useReducedMotion();

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig
        reducedMotion="user"
        skipAnimations={Boolean(reduceMotion)}
        transition={{ duration: MOTION.duration.base, ease: MOTION.ease }}
      >
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
