import { Container } from "@/components/ui/container";
import { Logo } from "@/components/brand/logo";

/** Temporary foundation page. The real homepage is built in Stage 3. */
export default function Home() {
  return (
    <main className="grid min-h-dvh place-items-center">
      <Container className="flex flex-col items-center gap-6 text-center">
        <Logo height={44} />
        <p className="font-serif text-2xl text-muted-foreground">Clarity before every campaign.</p>
      </Container>
    </main>
  );
}
