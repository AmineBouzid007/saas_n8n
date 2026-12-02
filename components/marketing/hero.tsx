"use client";

import { motion } from "motion/react";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { HeroPreview } from "./hero-preview";
import { SplitWords } from "@/components/motion/split-words";

const ease = [0.16, 1, 0.3, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Restrained warm glow behind the preview */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_78%_38%,rgb(255_83_34/0.09),transparent_70%)]"
      />
      {/* Decorative geometry: slow, faint, hidden on small screens to keep mobile light */}
      <motion.svg
        aria-hidden
        viewBox="0 0 100 112"
        fill="none"
        className="pointer-events-none absolute -top-28 -right-44 hidden w-[720px] text-sandstone sm:block"
        animate={{ rotate: 360 }}
        transition={{ duration: 240, repeat: Infinity, ease: "linear" }}
      >
        <path d="M50 4.5L95 30V82L50 107.5L5 82V30Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M50 22L80 39V73L50 90L20 73V39Z" stroke="currentColor" strokeWidth="0.8" />
      </motion.svg>
      <motion.span
        aria-hidden
        className="pointer-events-none absolute top-24 left-[46%] hidden size-3 rotate-45 border border-accent/70 lg:block"
        animate={{ y: [0, -10, 0], rotate: [45, 60, 45] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <Container className="relative grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-28">
        <div>
          <motion.p
            {...rise(0)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-soft"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Clarity before every campaign
          </motion.p>
          <h1 className="text-[2.75rem] sm:text-6xl lg:text-7xl">
            <SplitWords text="Better marketing starts with" start={0.1} />{" "}
            <span className="relative inline-block whitespace-nowrap">
              <em className="font-normal italic">understanding.</em>
              <motion.span
                aria-hidden
                className="absolute inset-x-0 -bottom-1 h-[0.09em] origin-left rounded-full bg-accent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.7, ease }}
              />
            </span>
          </h1>
          <motion.p {...rise(0.18)} className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
            Turn product information into structured advertising strategies with AI that helps you think, not think for you.
          </motion.p>
          <motion.div {...rise(0.28)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/sign-up" size="lg" arrow>Start Building Your Strategy</LinkButton>
            <LinkButton href="/#how-it-works" size="lg" variant="secondary">See How It Works</LinkButton>
          </motion.div>
        </div>

        <motion.div {...rise(0.4)}>
          <HeroPreview />
        </motion.div>
      </Container>
    </section>
  );
}
