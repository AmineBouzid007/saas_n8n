import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function FinalCta() {
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <Reveal>
          <div data-theme="dark" className="relative overflow-hidden rounded-3xl bg-background px-6 py-16 text-center text-foreground sm:px-12 sm:py-24">
            <svg aria-hidden viewBox="0 0 100 112" fill="none" className="pointer-events-none absolute -right-16 -bottom-24 w-72 text-steel/60">
              <path d="M50 4.5L95 30V82L50 107.5L5 82V30Z" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <h2 className="relative mx-auto max-w-2xl text-4xl sm:text-5xl">Start with your first product analysis.</h2>
            <p className="relative mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
              Understand your product, see what is missing, and review a strategy before you spend on advertising.
            </p>
            <div className="relative mt-9 flex justify-center">
              <LinkButton href="/sign-up" variant="accent" size="lg" arrow>Start Building Your Strategy</LinkButton>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
