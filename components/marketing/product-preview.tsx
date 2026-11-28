"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Camera } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { Skel } from "./skeleton";
import { STEPS } from "@/lib/content";
import { cn } from "@/lib/utils";

const TAB_LABELS = ["Submit", "Understand", "Missing info", "Questions", "Strategy", "Review"] as const;

function Field({ label, children }: { label: string; children?: React.ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-medium text-muted-foreground">{label}</p>
      {children ?? <div className="h-9 rounded-md border border-border bg-background" />}
    </div>
  );
}

function Row({ label, w }: { label: string; w: string }) {
  return (
    <div className="flex items-center justify-between gap-6 border-b border-border py-3 last:border-0">
      <span className="text-sm">{label}</span>
      <Skel w={w} className="max-w-[55%]" />
    </div>
  );
}

/** Illustrative layouts only. Labels mirror what the strategy engine produces; no values are shown. */
export function Panel({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <div className="space-y-4">
          <Field label="Product name" />
          <Field label="Language">
            <div className="flex gap-2">
              {["French", "Arabic", "Tunisian Derja"].map((l, i) => (
                <span key={l} className={cn("rounded-md border px-3 py-1.5 text-xs", i === 0 ? "border-accent bg-accent/10" : "border-border")}>{l}</span>
              ))}
            </div>
          </Field>
          <Field label="Product image">
            <div className="grid h-24 place-items-center rounded-md border border-dashed border-border-strong text-center">
              <div>
                <Camera className="mx-auto size-5 text-muted-foreground" />
                <p className="mt-1 text-xs text-muted-foreground">JPG, PNG or WEBP, under about 3 MB</p>
              </div>
            </div>
          </Field>
        </div>
      );
    case 1:
      return (
        <div>
          {[["Product type", "55%"], ["Colors", "40%"], ["Materials", "50%"], ["Key features (seen in photo)", "70%"], ["Seller claims", "60%"]].map(([l, w]) => (
            <Row key={l} label={l} w={w} />
          ))}
        </div>
      );
    case 2:
      return (
        <div>
          {[["Unclear points", "65%"], ["Size information", "50%"], ["Photo and seller disagree", "75%"]].map(([l, w]) => (
            <Row key={l} label={l} w={w} />
          ))}
        </div>
      );
    case 3:
      return (
        <div className="space-y-3">
          {[0, 1].map((i) => (
            <div key={i} className="rounded-lg border border-border p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">Question {i + 1}</span>
                <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">Priority</span>
              </div>
              <div className="mt-3 space-y-2"><Skel /><Skel w="70%" /></div>
              <p className="mt-3 text-xs text-muted-foreground">Why it matters</p>
              <div className="mt-1.5"><Skel w="55%" /></div>
              <div className="mt-3 h-9 rounded-md border border-border bg-background" />
            </div>
          ))}
        </div>
      );
    case 4:
      return (
        <div>
          {[["Executive summary", "60%"], ["Strategy", "75%"], ["Tracking readiness", "45%"], ["Risks and warnings", "65%"], ["Assumptions", "50%"], ["Knowledge references", "40%"]].map(([l, w]) => (
            <Row key={l} label={l} w={w} />
          ))}
        </div>
      );
    default:
      return (
        <div>
          <p className="mb-3 text-xs font-medium text-muted-foreground">Approval checklist</p>
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-3 border-b border-border py-3 last:border-0">
              <span className="size-4 rounded border border-border-strong" />
              <Skel w={`${75 - i * 12}%`} />
            </div>
          ))}
          <div className="mt-4 grid h-10 place-items-center rounded-md bg-foreground text-sm font-medium text-background">Mark as reviewed</div>
        </div>
      );
  }
}

export function ProductPreview() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? i + 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? i - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const n = (next + TAB_LABELS.length) % TAB_LABELS.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  return (
    <section className="border-t border-border py-20 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="mb-4 text-sm font-medium tracking-wide text-muted-foreground">Product preview</p>
          <h2 className="text-4xl sm:text-5xl">One workflow, six clear stages.</h2>
          <p className="mt-5 text-lg text-muted-foreground">Select a stage to see what the screen is for.</p>
        </Reveal>

        <Reveal className="mt-12">
          <div data-theme="dark" className="overflow-hidden rounded-3xl bg-background text-foreground shadow-lift">
            <div className="grid lg:grid-cols-[260px_1fr]">
              <div role="tablist" aria-label="Workflow stages" aria-orientation="vertical" className="flex gap-1 overflow-x-auto bg-charcoal p-3 lg:flex-col lg:p-4">
                {TAB_LABELS.map((label, i) => (
                  <button
                    key={label}
                    ref={(el) => { tabs.current[i] = el; }}
                    role="tab"
                    id={`tab-${i}`}
                    aria-selected={active === i}
                    aria-controls="preview-panel"
                    tabIndex={active === i ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => onKey(e, i)}
                    className="relative flex h-11 shrink-0 items-center gap-3 rounded-lg px-3 text-left text-sm font-medium whitespace-nowrap transition-colors hover:bg-steel/60"
                  >
                    {active === i && (
                      <motion.span layoutId="preview-active" className="absolute inset-0 rounded-lg bg-steel" transition={{ type: "spring", stiffness: 420, damping: 38 }} />
                    )}
                    <span className={cn("relative grid size-6 place-items-center rounded-full text-xs", active === i ? "bg-accent text-accent-foreground" : "bg-steel text-offwhite")}>{i + 1}</span>
                    <span className="relative">{label}</span>
                  </button>
                ))}
              </div>

              <div className="bg-background p-5 text-foreground sm:p-8" data-theme="light">
                <div id="preview-panel" role="tabpanel" aria-labelledby={`tab-${active}`} tabIndex={0}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                    >
                      <h3 className="text-2xl">{STEPS[active].title}</h3>
                      <p className="mt-2 max-w-xl text-muted-foreground">{STEPS[active].body}</p>
                      <div className="mt-6 max-w-xl rounded-xl border border-border bg-surface p-5" aria-hidden>
                        <Panel index={active} />
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <p className="mt-6 text-xs text-muted-foreground">Illustrative preview. Layouts show structure only, not real results.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
