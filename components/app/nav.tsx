"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { FilePlus2, LayoutDashboard, LogOut, Settings } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { signOutAction } from "@/app/(auth)/actions";
import { ThemeToggle } from "@/components/app/theme-scope";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/new", label: "New analysis", icon: FilePlus2, exact: false },
  { href: "/dashboard/settings", label: "Settings", icon: Settings, exact: false },
] as const;

function useActive() {
  const pathname = usePathname();
  return (href: string, exact: boolean) => (exact ? pathname === href : pathname === href || pathname.startsWith(href + "/"));
}

export function Sidebar({ email }: { email: string }) {
  const isActive = useActive();
  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-border bg-surface/50 p-4 dark:bg-black/20 text-foreground lg:flex">
      <Link href="/dashboard" aria-label="Startilo dashboard" className="px-2 py-3">
        <Logo height={28} />
      </Link>

      <nav aria-label="Dashboard" className="mt-6 flex flex-1 flex-col gap-1">
        {ITEMS.map(({ href, label, icon: Icon, exact }) => {
          const active = isActive(href, exact);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn("group relative flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors", active ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
            >
              {active && <motion.span layoutId="sidebar-active" className="absolute inset-0 rounded-lg bg-muted" transition={{ type: "spring", stiffness: 420, damping: 38 }} />}
              {active && <span aria-hidden className="absolute top-2.5 bottom-2.5 left-0 w-0.5 rounded-full bg-accent" />}
              <Icon className="relative size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
              <span className="relative">{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border pt-4">
        <p className="truncate px-3 text-xs text-muted-foreground" title={email}>{email}</p>
        <ThemeToggle withLabel className="mt-2 h-11 w-full px-3" />
        <form action={signOutAction}>
          <button type="submit" className="mt-1 flex h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
            <LogOut className="size-4" aria-hidden /> Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}

export function MobileNav() {
  const isActive = useActive();
  return (
    <>
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-md lg:hidden">
        <Link href="/dashboard" aria-label="Startilo dashboard"><Logo height={26} /></Link>
        <div className="flex items-center">
        <ThemeToggle className="size-11 justify-center" />
        <form action={signOutAction}>
          <button type="submit" aria-label="Sign out" className="grid size-11 place-items-center rounded-md text-muted-foreground hover:text-foreground">
            <LogOut className="size-5" />
          </button>
        </form>
        </div>
      </header>

      <nav aria-label="Dashboard" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
        {ITEMS.map(({ href, label, icon: Icon, exact }) => {
          const active = isActive(href, exact);
          return (
            <Link key={href} href={href} aria-current={active ? "page" : undefined} className={cn("flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium transition-colors", active ? "text-foreground" : "text-muted-foreground")}>
              <Icon className={cn("size-5", active && "text-accent")} aria-hidden />
              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
