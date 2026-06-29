"use client";

import { motion } from "framer-motion";
import { stagger, wordReveal, inView } from "@/lib/design/motion";

/**
 * Headline reveal that animates word-by-word with a blur-up. The signature
 * Polaris hero effect — premium, restrained, and reusable everywhere.
 */
export function RevealText({
  text,
  className,
  delay = 0,
  as: Tag = "h1",
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}) {
  const words = text.split(" ");
  const MotionTag = motion[Tag];

  return (
    <MotionTag
      className={className}
      variants={stagger(0.08, delay)}
      initial="hidden"
      whileInView="show"
      viewport={inView}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span variants={wordReveal} className="inline-block">
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
