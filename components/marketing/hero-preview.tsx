"use client";

import { motion } from "motion/react";
import { Camera, ShieldCheck } from "lucide-react";
import { Skel } from "./skeleton";
import { cn } from "@/lib/utils";

function Chip({ children, tone = "muted" }: { children: React.ReactNode; tone?: "muted" | "accent" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium",
        tone === "accent" ? "bg-accent/15 text-foreground" : "bg-muted text-muted-foreground",
      )}
    >
      {tone === "accent" && <span className="size-1.5 animate-pulse rounded-full bg-accent" />}
      {children}
    </span>
  );
}

function Stage({ n, title, children, className }: { n: number; title: string; children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-lg border border-border bg-surface p-3", className)}>
      <p className="text-[11px] font-semibold text-foreground [font-family:var(--font-sans)]">
        {n}. {title}
      </p>
      <div className="mt-2.5 space-y-2">{children}</div>
    </div>
  );
}

/** Illustrative mockup of the Startilo workflow. All content is placeholder structure, not data. */
export function HeroPreview() {
  return (
    <div className="relative">
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        role="img"
        aria-label="Illustrative preview of the Startilo workflow: product submission, product understanding, missing information, marketing questions, proposed strategy and human review."
        className="overflow-hidden rounded-2xl border border-border-strong bg-background shadow-lift"
      >
        <div className="flex">
          <div aria-hidden className="hidden w-12 shrink-0 flex-col items-center gap-3 bg-charcoal py-4 sm:flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/symbol-dark.svg" alt="" width={22} height={25} />
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={cn("h-1.5 w-5 rounded-full", i === 0 ? "bg-accent" : "bg-steel")} />
            ))}
          </div>

          <div aria-hidden className="min-w-0 flex-1 p-4">
            <div className="flex items-center justify-between">
              <p className="font-serif text-lg">Campaign Strategy Builder</p>
              <Chip>Illustrative</Chip>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <Stage n={1} title="Product Submission">
                <div className="rounded-md border border-border px-2 py-1.5">
                  <span className="text-[9px] text-muted-foreground">Product name</span>
                </div>
                <div className="grid h-12 place-items-center rounded-md border border-dashed border-border-strong">
                  <Camera className="size-4 text-muted-foreground" />
                </div>
              </Stage>
              <Stage n={2} title="Product Understanding">
                <Chip tone="accent">Analyzing</Chip>
                <Skel /><Skel w="80%" /><Skel w="60%" />
              </Stage>
              <Stage n={3} title="Missing Info">
                <Skel /><Skel w="70%" /><Skel w="85%" />
              </Stage>
              <Stage n={4} title="Marketing Questions">
                <Chip>Your input needed</Chip>
                <Skel w="90%" /><Skel w="55%" />
              </Stage>
              <Stage n={5} title="Proposed Strategy">
                <Skel /><Skel w="75%" /><Skel w="90%" />
              </Stage>
              <Stage n={6} title="Human Review">
                <Skel w="80%" />
                <div className="grid h-7 place-items-center rounded-md bg-foreground text-[10px] font-medium text-background">
                  Mark as reviewed
                </div>
              </Stage>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        aria-hidden
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2.5 shadow-lift sm:flex lg:-left-8"
      >
        <ShieldCheck className="size-4 text-accent" />
        <span className="text-xs font-medium">A recommendation, never an autopilot</span>
      </motion.div>
    </div>
  );
}
