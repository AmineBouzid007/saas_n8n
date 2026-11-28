import { Container } from "@/components/ui/container";

type PageHeroProps = { eyebrow: string; title: React.ReactNode; children?: React.ReactNode };

/** Shared heading block for secondary marketing pages. Static, so it works with no JavaScript. */
export function PageHero({ eyebrow, title, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_80%_at_85%_0%,rgb(255_83_34/0.08),transparent_70%)]"
      />
      <Container className="relative py-16 sm:py-24">
        <p className="mb-4 text-sm font-medium tracking-wide text-muted-foreground">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl sm:text-6xl">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">{children}</div>}
      </Container>
    </section>
  );
}
