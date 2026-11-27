"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  /** Seconds. Use small steps (0.08) to stagger siblings. */
  delay?: number;
  /** Vertical travel in px; kept small so it stays subtle and cheap on mobile. */
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "p" | "h1" | "h2";
};

/** Fade + rise on scroll-into-view. Transform/opacity only. */
export function Reveal({ children, delay = 0, y = 16, className, as = "div" }: RevealProps) {
  const Component = motion[as];
  return (
    <Component
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Component>
  );
}
