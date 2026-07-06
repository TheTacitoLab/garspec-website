"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Standard reveal-on-scroll: fade + slight rise, once.
 *
 * Always renders the same motion element. Swapping to a plain div for
 * reduced-motion users would leave the SSG-inlined `opacity: 0` on the
 * server-rendered node forever (React does not reconcile the stale style
 * attribute), blanking the page. MotionConfig reducedMotion="user" in
 * MotionProvider strips the transform for reduced-motion users, and the
 * `reveal-guard` class (see globals.css + the noscript style in layout)
 * forces visibility when JS is unavailable or reduced motion is on.
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={`reveal-guard ${className}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
