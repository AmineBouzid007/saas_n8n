import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/motion/reveal";
import { STEPS } from "@/lib/content";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="mb-4 text-sm font-medium tracking-wide text-muted-foreground">How it works</p>
          <h2 className="text-4xl sm:text-5xl">From product photo to a strategy you can review.</h2>
        </Reveal>

        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 3) * 0.08} className="group">
              <Card interactive className="h-full">
                <span className="grid size-9 place-items-center rounded-full border border-border-strong font-serif text-base transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-xl">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.body}</p>
              </Card>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
