"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Camera, ShieldCheck } from "lucide-react";
import { Skel } from "./skeleton";
import { cn } from "@/lib/utils";

const STEP_MS = 2400;

function Chip({ children, live = false }: { children: React.ReactNode; live?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium",
        live ? "bg-accent/15 text-foreground" : "bg-muted text-muted-foreground",
      )}
    >
      {live && <span className="size-1.5 animate-pulse rounded-full bg-accent" />}
      {children}
    </span>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="8" className="fill-accent" />
      <motion.path
        d="M4.5 8.4l2.3 2.3 4.7-5"
        stroke="#0F0E0D"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />
    </svg>
  );
}

type StageState = "idle" | "active" | "done";

function Stage({ n, title, state, children }: { n: number; title: string; state: StageState; children?: React.ReactNode }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border bg-surface p-3 transition-[border-color,box-shadow,opacity] duration-500",
        state === "active" ? "border-accent shadow-soft" : "border-border",
        state === "idle" ? "opacity-80" : "opacity-100",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-[11px] font-semibold text-foreground [font-family:var(--font-sans)]">
          {n}. {title}
        </p>
        {state === "done" && <Check />}
      </div>
      <div className="mt-2.5 space-y-2">{children}</div>
      {state === "active" && (
        <motion.span
          key="bar"
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: STEP_MS / 1000, ease: "linear" }}
        />
      )}
    </div>
  );
}

/**
 * Illustrative mockup of the Startilo workflow. All content is placeholder structure, not data.
 * It steps through the six stages on a loop (idle animation) and tilts gently toward the pointer.
 */
export function HeroPreview() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(reduce ? -1 : 0);

  useEffect(() => {
    if (reduce) return;
    // Hold on the last stage a little longer, then restart the loop
    const id = setTimeout(() => setActive((a) => (a >= 5 ? 0 : a + 1)), active === 5 ? STEP_MS + 1200 : STEP_MS);
    return () => clearTimeout(id);
  }, [active, reduce]);

  const stateOf = (i: number): StageState => (i === active ? "active" : i < active ? "done" : "idle");

  // Spring-physics tilt toward the pointer (fine pointers only)
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-3, 3]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [3, -3]), { stiffness: 120, damping: 18 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div className="relative" onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
        <motion.div
          style={{ rotateX, rotateY, transformPerspective: 1100 }}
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
                <Stage n={1} title="Product Submission" state={stateOf(0)}>
                  <div className="rounded-md border border-border px-2 py-1.5">
                    <span className="text-[9px] text-muted-foreground">Product name</span>
                  </div>
                  <div className="grid h-12 place-items-center rounded-md border border-dashed border-border-strong">
                    <Camera className="size-4 text-muted-foreground" />
                  </div>
                </Stage>
                <Stage n={2} title="Product Understanding" state={stateOf(1)}>
                  <Chip live={active === 1}>{active === 1 ? "Analyzing" : "Understanding"}</Chip>
                  <Skel shimmer={active === 1} /><Skel shimmer={active === 1} w="80%" /><Skel shimmer={active === 1} w="60%" />
                </Stage>
                <Stage n={3} title="Missing Info" state={stateOf(2)}>
                  <Skel shimmer={active === 2} /><Skel shimmer={active === 2} w="70%" /><Skel shimmer={active === 2} w="85%" />
                </Stage>
                <Stage n={4} title="Marketing Questions" state={stateOf(3)}>
                  <Chip live={active === 3}>Your input needed</Chip>
                  <Skel w="90%" /><Skel w="55%" />
                </Stage>
                <Stage n={5} title="Proposed Strategy" state={stateOf(4)}>
                  <Skel shimmer={active === 4} /><Skel shimmer={active === 4} w="75%" /><Skel shimmer={active === 4} w="90%" />
                </Stage>
                <Stage n={6} title="Human Review" state={stateOf(5)}>
                  <Skel w="80%" />
                  <div className="grid h-7 place-items-center rounded-md bg-foreground text-[10px] font-medium text-background">
                    Mark as reviewed
                  </div>
                </Stage>
              </div>
            </div>
          </div>
        </motion.div>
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
