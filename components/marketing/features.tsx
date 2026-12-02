import { Check, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { Spotlight } from "@/components/motion/spotlight";
import { CURRENT_FEATURES, PLANNED_FEATURES } from "@/lib/content";

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 border-t border-border py-20 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="mb-4 text-sm font-medium tracking-wide text-muted-foreground">Features</p>
          <h2 className="text-4xl sm:text-5xl">What Startilo does, and what is still to come.</h2>
        </Reveal>

        <div className="mt-14">
          <h3 className="font-sans text-sm font-semibold">Built into the strategy engine</h3>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            These capabilities already run in Startilo&apos;s analysis workflow. The web app around them is still being built.
          </p>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CURRENT_FEATURES.map((f, i) => (
              <Reveal as="li" key={f.title} delay={(i % 3) * 0.08} className="group">
                <Spotlight className="h-full">
                  <Check className="size-5 text-accent transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                  <h4 className="mt-4 font-serif text-xl">{f.title}</h4>
                  <p className="mt-2 text-muted-foreground">{f.body}</p>
                </Spotlight>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="mt-14">
          <h3 className="font-sans text-sm font-semibold">Planned</h3>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">Not available yet. Listed so you know what is coming.</p>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PLANNED_FEATURES.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 0.08}>
                <div className="h-full rounded-xl border border-dashed border-border-strong p-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                    <Clock className="size-3" aria-hidden /> Planned
                  </span>
                  <h4 className="mt-4 font-serif text-xl">{f.title}</h4>
                  <p className="mt-2 text-muted-foreground">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
