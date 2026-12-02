"use client";

import { motion } from "motion/react";
import { CircleAlert, FolderOpen } from "lucide-react";
import { EmptyState } from "@/components/app/empty-state";

export type RunRow = { id: string; created_at: string; status: string | null; product_name: string | null; language: string | null };

const LANG: Record<string, string> = { fr: "French", ar: "Arabic", derja: "Tunisian Arabic" };

// The workflow decides the status values, so they are shown as stored (only tidied for reading).
const tidy = (s: string) => s.replace(/[_-]+/g, " ").replace(/^./, (c) => c.toUpperCase());

const fmt = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }).format(new Date(iso)) + " UTC";

export function RunList({ runs, failed }: { runs: RunRow[]; failed?: { code?: string; message?: string } }) {
  if (failed) {
    return (
      <EmptyState icon={<CircleAlert className="size-5" />} title="Could not load your analyses" className="mt-6">
        Something went wrong while reading them. Refresh the page to try again.
        {failed.code || failed.message ? (
          <span className="mt-2 block break-words font-mono text-xs">
            {failed.code ? `Code ${failed.code}: ` : ""}
            {failed.message}
          </span>
        ) : null}
      </EmptyState>
    );
  }
  if (runs.length === 0) {
    return (
      <EmptyState icon={<FolderOpen className="size-5" />} title="No analyses yet" className="mt-6">
        Your analyses will appear here once you submit a product.
      </EmptyState>
    );
  }
  return (
    <motion.ul initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.06 } } }} className="mt-6 divide-y divide-border rounded-lg border border-border">
      {runs.map((r) => (
        <motion.li key={r.id} variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } } }} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3.5">
          <div className="min-w-0">
            <p className="truncate font-medium">{r.product_name || "Untitled product"}</p>
            <p className="text-sm text-muted-foreground">
              {fmt(r.created_at)}
              {r.language ? ` · ${LANG[r.language] ?? r.language}` : ""}
            </p>
          </div>
          <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">{r.status ? tidy(r.status) : "No status"}</span>
        </motion.li>
      ))}
    </motion.ul>
  );
}
