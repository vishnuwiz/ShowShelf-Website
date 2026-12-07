"use client";
import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Honours the visitor's reduced-motion setting for every animation below it. */
export function Motion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
