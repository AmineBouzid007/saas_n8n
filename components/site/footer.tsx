import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/ui/container";
import { NAV_LINKS } from "@/lib/content";

const linkCls =
  "relative text-sm text-muted-foreground transition-colors hover:text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo height={28} />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            The AI-powered marketing strategy platform. Clarity before every campaign.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-3 text-xs font-medium tracking-widest text-muted-foreground uppercase [font-family:var(--font-sans)]">Explore</h2>
          <ul className="space-y-2">
            {NAV_LINKS.filter((l) => l.label !== "Home").map((l) => (
              <li key={l.label}>
                <Link href={l.href} className={linkCls}>{l.label}</Link>
              </li>
            ))}
            <li><Link href="/sign-in" className={linkCls}>Sign In</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 text-xs font-medium tracking-widest text-muted-foreground uppercase [font-family:var(--font-sans)]">Legal</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Privacy Policy (coming soon)</li>
            <li>Terms of Service (coming soon)</li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-xs font-medium tracking-widest text-muted-foreground uppercase [font-family:var(--font-sans)]">Contact</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Email: to be added</li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-border">
        <Container className="py-5 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Startilo. All rights reserved.
        </Container>
      </div>
    </footer>
  );
}
