"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

import { THEME_COOKIE, type AppTheme } from "@/lib/theme";

const Ctx = createContext<{ theme: AppTheme; toggle: () => void } | null>(null);

/**
 * Sets the dashboard's theme. The server reads the saved choice from a cookie, so the first paint
 * already has the right theme (no flash). Only a harmless preference is stored.
 */
export function ThemeScope({ initial, className, children }: { initial: AppTheme; className?: string; children: React.ReactNode }) {
  const [theme, setTheme] = useState<AppTheme>(initial);
  const toggle = useCallback(() => {
    setTheme((current) => {
      const next: AppTheme = current === "dark" ? "light" : "dark";
      try {
        document.cookie = `${THEME_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
      } catch {
        // Cookies blocked: the theme still changes for this visit.
      }
      return next;
    });
  }, []);

  return (
    <Ctx.Provider value={{ theme, toggle }}>
      <div data-theme={theme} className={cn("transition-colors duration-300", className)}>
        {children}
      </div>
    </Ctx.Provider>
  );
}

/** Sun/Moon switch. Shows the theme you would switch to. */
export function ThemeToggle({ className, withLabel = false }: { className?: string; withLabel?: boolean }) {
  const ctx = useContext(Ctx);
  if (!ctx) return null;
  const toDark = ctx.theme === "light";
  const label = toDark ? "Switch to dark theme" : "Switch to light theme";
  return (
    <button
      type="button"
      onClick={ctx.toggle}
      aria-label={label}
      title={label}
      className={cn("flex items-center gap-3 rounded-lg text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", className)}
    >
      {toDark ? <Moon className="size-4" aria-hidden /> : <Sun className="size-4" aria-hidden />}
      {withLabel && <span>{toDark ? "Dark theme" : "Light theme"}</span>}
    </button>
  );
}
