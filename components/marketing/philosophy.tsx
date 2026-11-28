import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";

const PRINCIPLES = [
  { title: "It shows what it knows", body: "Startilo describes only what your photo and your notes support. Everything else is marked unknown." },
  { title: "It separates fact from assumption", body: "Strategies list their assumptions and risks apart from verified information." },
  { title: "You make the decision", body: "Every strategy is a recommendation to review. Nothing is launched or published for you." },
];

export function Philosophy() {
  return (
    <section id="philosophy" className="border-y border-border bg-surface py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="mb-4 text-sm font-medium tracking-wide text-muted-foreground">Our philosophy</p>
          <h2 className="text-4xl sm:text-5xl">AI should be an <em className="font-normal italic">advisor</em>, not an autopilot.</h2>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Good advertising starts with knowing your product and your business. Startilo helps you understand both, shows you
            what is still missing, and gives you a structured strategy to think with, so the final call stays yours.
          </p>
        </Reveal>

        <ul className="space-y-6">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08} className="border-l-2 border-border pl-6 transition-colors duration-300 hover:border-accent">
              <h3 className="text-xl">{p.title}</h3>
              <p className="mt-1.5 text-muted-foreground">{p.body}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
