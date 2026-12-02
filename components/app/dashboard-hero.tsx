"use client";

import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { STEPS } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;
const rise = (delay: number, y = 16) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

/** Welcome band: pill, headline, text and button, with a tilted glass panel listing the six stages. */
export function DashboardHero({ name }: { name: string | null }) {
  return (
    <section className="relative grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-6">
      <div>
        <motion.p {...rise(0, 8)} className="pill-glow inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-foreground/80">
          <Sparkles className="size-3.5 text-accent" aria-hidden /> Your workspace
        </motion.p>
        <motion.h1 {...rise(0.08)} className="mt-5 text-5xl sm:text-6xl">
          {name ? (
            <>
              Welcome,
              <br />
              <em className="font-normal italic">{name}.</em>
            </>
          ) : (
            <>
              Welcome <em className="font-normal italic">back.</em>
            </>
          )}
        </motion.h1>
        <motion.p {...rise(0.18)} className="mt-5 max-w-md text-lg text-muted-foreground">
          Start with a product. Startilo helps you understand it before you decide how to advertise it.
        </motion.p>
        <motion.div {...rise(0.28)} className="mt-8">
          <LinkButton href="/dashboard/new" variant="glass" size="lg" arrow>New product analysis</LinkButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.35, ease }}
        className="tilt-stage hidden justify-end sm:flex"
      >
        <div className="tilt-panel w-full max-w-md rounded-2xl p-5 pb-16">
          <p className="text-xs font-medium tracking-wide text-muted-foreground">How every analysis runs</p>
          <h2 className="mt-1 text-2xl">Six stages</h2>
          <ol className="mt-5 space-y-2.5">
            {STEPS.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.7 + i * 0.07, ease }}
                className="flex items-center gap-3 rounded-lg border border-border bg-foreground/[0.04] px-3 py-2.5 text-sm"
              >
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent/15 font-serif text-xs text-accent">{i + 1}</span>
                <span>{s.title}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </motion.div>
    </section>
  );
}
