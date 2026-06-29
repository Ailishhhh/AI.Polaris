"use client";

import { motion, type Variants } from "framer-motion";
import { fadeUp, inView } from "@/lib/design/motion";
import type { ReactNode } from "react";

/**
 * Scroll-triggered reveal wrapper. Wrap any block to give it the Polaris
 * entrance. Pass a custom variant to override the default fade-up.
 */
export function Reveal({
  children,
  className,
  variants = fadeUp,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </motion.div>
  );
}
