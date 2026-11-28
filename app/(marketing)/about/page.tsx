import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/marketing/page-hero";
import { FinalCta } from "@/components/marketing/final-cta";
import { ABOUT_PRINCIPLES } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "Why Startilo exists: AI should be an advisor, not an autopilot, and good marketing thinking should be accessible to small businesses.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Startilo"
        title={
          <>
            AI should be an <em className="font-normal italic">advisor</em>, not an autopilot.
          </>
        }
      >
        <p>Startilo helps business owners understand their products and make better advertising decisions, without pretending AI can replace human judgment.</p>
      </PageHero>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl">Why we are building it</h2>
          </Reveal>
          <Reveal delay={0.08} className="space-y-5 text-lg text-muted-foreground">
            <p>
              Small and medium-sized businesses, online sellers and first-time founders often need to advertise without a marketing
              team. They know their product well but not the questions a marketer would ask before spending a budget.
            </p>
            <p>
              Many AI tools respond by producing confident-looking campaigns from very little information. Startilo takes the opposite
              route: understand the product, find what is missing, ask the right questions, and only then propose a strategy,
              clearly marking what is verified, what is assumed and what is unknown.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-border bg-surface py-16 sm:py-24">
        <Container>
          <Reveal>
            <h2 className="max-w-2xl text-3xl sm:text-4xl">What we believe</h2>
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {ABOUT_PRINCIPLES.map((p, i) => (
              <Reveal as="li" key={p.title} delay={(i % 2) * 0.08}>
                <Card interactive className="h-full bg-background">
                  <h3 className="text-xl">{p.title}</h3>
                  <p className="mt-2 text-muted-foreground">{p.body}</p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="max-w-3xl">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl">Where things stand</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Startilo is in early development. The strategy engine already analyses a product from a photo, asks relevant questions
              and drafts a strategy. The web app around it is still being built, and features that are not available yet are labelled as
              planned.
            </p>
            <div className="mt-7">
              <LinkButton href="/how-it-works" variant="secondary" arrow>See how it works</LinkButton>
            </div>
          </Reveal>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
