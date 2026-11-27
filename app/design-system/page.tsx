import type { Metadata } from "next";
import { Logo } from "@/components/brand/logo";
import { Button, LinkButton } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";

// Internal reference page for the design foundation. Not linked from the site.
export const metadata: Metadata = { title: "Design system", robots: { index: false, follow: false } };

const palette = [
  { name: "Charcoal", hex: "#0F0E0D", cls: "bg-charcoal" },
  { name: "Vermillion", hex: "#FF5322", cls: "bg-vermillion" },
  { name: "Off-white", hex: "#FBF9F6", cls: "bg-offwhite border border-border" },
  { name: "Sandstone", hex: "#E8E4DD", cls: "bg-sandstone" },
  { name: "Steel", hex: "#3C3B3A", cls: "bg-steel" },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal as="section" className="border-t border-border py-12">
      <h2 className="mb-6 text-sm font-medium tracking-widest text-muted-foreground uppercase [font-family:var(--font-sans)]">
        {title}
      </h2>
      {children}
    </Reveal>
  );
}

export default function DesignSystemPage() {
  return (
    <main className="py-16">
      <Container>
        <p className="mb-2 text-sm text-muted-foreground">Internal reference, not part of the public site</p>
        <h1 className="mb-12 text-5xl sm:text-6xl">Design system</h1>

        <Section title="Logo">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid place-items-center rounded-xl border border-border bg-offwhite p-10">
              <Logo tone="light" height={40} />
            </div>
            <div className="grid place-items-center rounded-xl bg-charcoal p-10">
              <Logo tone="dark" height={40} />
            </div>
            <div className="flex items-center justify-around rounded-xl border border-border bg-offwhite p-10">
              <Logo variant="symbol" tone="light" height={48} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/app-icon.svg" alt="App icon" width={56} height={56} />
            </div>
            <div className="flex items-center justify-around rounded-xl bg-charcoal p-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/symbol-mono-white.svg" alt="Monochrome symbol" width={43} height={48} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo-horizontal-mono-white.svg" alt="Monochrome logo" width={170} height={36} />
            </div>
          </div>
        </Section>

        <Section title="Palette">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {palette.map((c) => (
              <div key={c.name}>
                <div className={`h-20 rounded-lg ${c.cls}`} />
                <p className="mt-2 text-sm font-medium">{c.name}</p>
                <p className="text-sm text-muted-foreground">{c.hex}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Typography">
          <p className="font-serif text-6xl">Advisor</p>
          <p className="mt-2 font-serif text-2xl text-muted-foreground">AI should be an advisor, not an autopilot.</p>
          <p className="mt-8 text-4xl font-medium tracking-tight">Campaign</p>
          <p className="mt-2 max-w-prose text-muted-foreground">
            Interface text uses a clean sans-serif with generous line height. Headlines use an editorial serif for warmth and
            authority.
          </p>
        </Section>

        <Section title="Buttons">
          <div className="flex flex-wrap items-center gap-3">
            <LinkButton href="#" arrow>Start Building Your Strategy</LinkButton>
            <LinkButton href="#" variant="accent">Get Started</LinkButton>
            <LinkButton href="#" variant="secondary">See How It Works</LinkButton>
            <Button variant="ghost">Ghost</Button>
            <Button loading>Analyzing</Button>
            <Button disabled>Disabled</Button>
          </div>
        </Section>

        <Section title="Cards">
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <h3 className="text-xl">Static card</h3>
              <p className="mt-2 text-muted-foreground">Subtle border and soft shadow.</p>
            </Card>
            <Card interactive>
              <h3 className="text-xl">Interactive card</h3>
              <p className="mt-2 text-muted-foreground">Hover for elevation and an orange border.</p>
            </Card>
          </div>
        </Section>

        <div data-theme="dark" className="rounded-2xl bg-background p-8 text-foreground">
          <h2 className="text-3xl">Dark theme</h2>
          <p className="mt-2 text-muted-foreground">Scoped with data-theme=&quot;dark&quot;; used by the app surfaces.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href="#">Primary</LinkButton>
            <LinkButton href="#" variant="accent">Accent</LinkButton>
            <LinkButton href="#" variant="secondary">Secondary</LinkButton>
          </div>
          <Card interactive className="mt-6">
            <p className="text-muted-foreground">Card on dark surface.</p>
          </Card>
        </div>
      </Container>
    </main>
  );
}
