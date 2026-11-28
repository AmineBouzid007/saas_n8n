"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useSpring } from "motion/react";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { STEPS } from "@/lib/content";
import { cn } from "@/lib/utils";

function Step({ index, title, body }: { index: number; title: string; body: string }) {
  const ref = useRef<HTMLLIElement>(null);
  // Becomes "reached" once the step passes the middle of the viewport, and stays that way
  const reached = useInView(ref, { once: true, margin: "0px 0px -50% 0px" });

  return (
    <li ref={ref} className="group relative pb-12 pl-14 last:pb-0">
      <span
        className={cn(
          "absolute top-0 left-0 grid size-9 place-items-center rounded-full border font-serif text-base transition-[background-color,border-color,color,transform] duration-500 group-hover:scale-110",
          reached ? "border-accent bg-accent text-accent-foreground" : "border-border-strong bg-background text-foreground",
        )}
      >
        {index + 1}
      </span>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <h3 className="pt-1 text-2xl">{title}</h3>
        <p className="mt-2 max-w-lg text-muted-foreground">{body}</p>
      </motion.div>
    </li>
  );
}

export function HowItWorks() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 60%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <section id="how-it-works" className="scroll-mt-20 py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-4 text-sm font-medium tracking-wide text-muted-foreground">How it works</p>
          <h2 className="text-4xl sm:text-5xl">
            From product photo to a strategy you can <em className="font-normal italic">review</em>.
          </h2>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            Six clear stages. At every one of them you can see what the AI knows, what it does not, and what is still your call.
          </p>
          <div className="mt-7">
            <LinkButton href="/how-it-works" variant="secondary" arrow>Explore each stage</LinkButton>
          </div>
        </Reveal>

        <ol ref={list} className="relative">
          <span aria-hidden className="absolute top-2 bottom-2 left-[17px] w-px bg-border" />
          <motion.span
            aria-hidden
            className="absolute top-2 bottom-2 left-[17px] w-px origin-top bg-accent"
            style={{ scaleY: fill }}
          />
          {STEPS.map((s, i) => (
            <Step key={s.title} index={i} title={s.title} body={s.body} />
          ))}
        </ol>
      </Container>
    </section>
  );
}
