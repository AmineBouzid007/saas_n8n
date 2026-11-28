"use client";

import { AnimatePresence, motion } from "motion/react";
import { CircleAlert, CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export type Feedback = { type: "error" | "success"; text: string } | null;

/** Announces form-level results to screen readers and animates in subtly. */
export function FormMessage({ feedback }: { feedback: Feedback }) {
  return (
    <div aria-live="polite">
      <AnimatePresence initial={false}>
        {feedback && (
          <motion.div
            key={feedback.text}
            role={feedback.type === "error" ? "alert" : "status"}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "flex items-start gap-2.5 rounded-md border px-3.5 py-3 text-sm",
              feedback.type === "error"
                ? "border-red-600/30 bg-red-600/5 text-red-800 dark:text-red-300"
                : "border-emerald-600/30 bg-emerald-600/5 text-emerald-900 dark:text-emerald-300",
            )}
          >
            {feedback.type === "error" ? <CircleAlert className="mt-0.5 size-4 shrink-0" /> : <CircleCheck className="mt-0.5 size-4 shrink-0" />}
            <span>{feedback.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
