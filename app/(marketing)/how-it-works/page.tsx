import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/marketing/page-hero";
import { Panel } from "@/components/marketing/product-preview";
import { FinalCta } from "@/components/marketing/final-cta";
import { STAGE_DETAILS, STEPS } from "@/lib/content";

export const metadata: Metadata = {
  title: "How It Works",
  description: "The six stages from product photo to a strategy you review: submit, understand, find gaps, answer questions, strategy, review.",
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title={
          <>
            Six stages, and <em className="font-normal italic">you</em> stay in charge of every one.
          </>
        }
      >
        <p>Startilo turns what you know about a product into a structured strategy, and shows you what it knows, what it assumed and what is still missing.</p>
      </PageHero>

      <section className="py-8 sm:py-12">
        <Container>
          <ol>
            {STEPS.map((step, i) => {
              const d = STAGE_DETAILS[i];
              return (
                <li key={step.title} className="grid gap-8 border-b border-border py-14 last:border-0 lg:grid-cols-2 lg:gap-16 lg:py-20">
                  <Reveal className={i % 2 === 1 ? "lg:order-2" : undefined}>
                    <span className="grid size-10 place-items-center rounded-full border border-accent bg-accent font-serif text-lg text-accent-foreground">
                      {i + 1}
                    </span>
                    <h2 className="mt-5 text-3xl sm:text-4xl">{step.title}</h2>
                    <p className="mt-4 text-lg text-muted-foreground">{step.body}</p>

                    <h3 className="mt-8 font-sans text-sm font-semibold">{d.heading}</h3>
                    <ul className="mt-3 space-y-2.5">
                      {d.items.map((item) => (
                        <li key={item} className="flex gap-3 text-muted-foreground">
                          <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 text-sm text-foreground/70">{d.note}</p>
                  </Reveal>

                  <Reveal delay={0.1} className={i % 2 === 1 ? "lg:order-1" : undefined}>
                    <div className="rounded-2xl border border-border bg-muted/40 p-4 sm:p-6">
                      <div aria-hidden className="rounded-xl border border-border bg-surface p-5 shadow-soft">
                        <Panel index={i} />
                      </div>
                      <p className="mt-3 text-xs text-muted-foreground">Illustrative layout. Shows structure only, not real results.</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <section className="border-t border-border py-16 sm:py-20">
        <Container className="max-w-3xl">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl">What Startilo will not do</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              It does not publish ads, launch campaigns or edit your accounts. It does not treat an AI-written strategy as approved.
              It gives you a recommendation and a checklist, and the decision stays with you.
            </p>
            <div className="mt-7">
              <LinkButton href="/about" variant="secondary" arrow>Read our philosophy</LinkButton>
            </div>
          </Reveal>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
