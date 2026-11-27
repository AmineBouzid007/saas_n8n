import { cn } from "@/lib/utils";

/** Placeholder line used in illustrative UI previews. Carries no data. */
export function Skel({ w = "100%", className }: { w?: string; className?: string }) {
  return <span aria-hidden className={cn("block h-2 rounded-full bg-muted", className)} style={{ width: w }} />;
}
