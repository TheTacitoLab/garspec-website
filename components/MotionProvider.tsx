"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Site-wide motion policy: with prefers-reduced-motion, Framer Motion
 * disables transform animations automatically while opacity still resolves,
 * so content is never left invisible. Components must NOT switch between
 * motion and plain elements based on useReducedMotion — a swapped-out
 * element keeps the SSG-prerendered `opacity: 0` forever.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
