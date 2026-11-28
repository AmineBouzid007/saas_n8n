import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { isSupabaseConfigured } from "@/lib/env";

/** Two-panel layout shared by every auth page. */
export function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle?: string; children: React.ReactNode; footer?: React.ReactNode }) {
  const configured = isSupabaseConfigured();
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_1.05fr]">
      <aside data-theme="dark" className="relative hidden overflow-hidden bg-background p-12 text-foreground lg:flex lg:flex-col lg:justify-between">
        <Link href="/" aria-label="Startilo home">
          <Logo height={30} />
        </Link>
        <svg aria-hidden viewBox="0 0 100 112" fill="none" className="pointer-events-none absolute -right-24 -bottom-28 w-[420px] text-steel/70">
          <path d="M50 4.5L95 30V82L50 107.5L5 82V30Z" stroke="currentColor" strokeWidth="1" />
          <path d="M50 22L80 39V73L50 90L20 73V39Z" stroke="currentColor" strokeWidth="0.7" />
        </svg>
        <div className="relative max-w-md">
          <p className="font-serif text-4xl leading-tight">
            AI should be an <em className="italic">advisor</em>, not an autopilot.
          </p>
          <p className="mt-5 text-muted-foreground">Understand your product, see what is missing, and review a strategy before you spend on advertising.</p>
        </div>
        <p className="relative text-sm text-muted-foreground">Clarity before every campaign.</p>
      </aside>

      <main className="flex flex-col px-4 py-8 sm:px-8">
        <Link href="/" aria-label="Startilo home" className="self-start lg:hidden">
          <Logo height={28} />
        </Link>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <h1 className="text-3xl sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-2 text-muted-foreground">{subtitle}</p>}

          {!configured && (
            <p role="status" className="mt-6 rounded-md border border-border-strong bg-muted/60 px-3.5 py-3 text-sm text-muted-foreground">
              Sign-in is not available yet.
              {process.env.NODE_ENV !== "production" && (
                <> Set <code className="font-mono text-xs">NEXT_PUBLIC_SUPABASE_URL</code> and <code className="font-mono text-xs">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in <code className="font-mono text-xs">.env.local</code>.</>
              )}
            </p>
          )}

          <div className="mt-8">{children}</div>
          {footer && <div className="mt-8 text-center text-sm text-muted-foreground">{footer}</div>}
        </div>
      </main>
    </div>
  );
}

export const authLink =
  "font-medium text-foreground underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent";
