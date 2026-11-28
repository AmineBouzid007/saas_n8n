import { cn } from "@/lib/utils";

/** Placeholder line used in illustrative UI previews. Carries no data. */
export function Skel({ w = "100%", shimmer = false, className }: { w?: string; shimmer?: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("relative block h-2 overflow-hidden rounded-full bg-muted", shimmer && "shimmer", className)}
      style={{ width: w }}
    />
  );
}
