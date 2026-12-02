"use client";

import { cn } from "@/lib/utils";

/**
 * An interactive card (same look as <Card interactive>) with a soft light that follows the pointer on hover.
 * Uses CSS variables, so moving the mouse does not re-render React. Touch devices never see it.
 */
export function Spotlight({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "group/spot relative isolate overflow-hidden rounded-xl border border-border bg-surface p-6 shadow-soft",
        "transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-accent/60 hover:shadow-lift",
        className,
      )}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100 motion-reduce:hidden"
        style={{ background: "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgb(255 83 34 / 0.10), transparent 70%)" }}
      />
      {children}
    </div>
  );
}
