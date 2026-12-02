"use client";

import { motion } from "motion/react";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Headline text that rises word by word from behind a clip line.
 * Screen readers get the full sentence once (aria-label); the animated words are hidden from them.
 * `start` is the delay in seconds before the first word.
 */
export function SplitWords({ text, start = 0, step = 0.055 }: { text: string; start?: number; step?: number }) {
  const words = text.split(" ");
  return (
    <span aria-label={text} role="text">
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.14em] align-bottom -mb-[0.14em]">
          <motion.span
            className="inline-block"
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: start + i * step, ease }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
