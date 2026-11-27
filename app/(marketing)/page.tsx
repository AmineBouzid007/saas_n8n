import { Hero } from "@/components/marketing/hero";
import { Philosophy } from "@/components/marketing/philosophy";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { Features } from "@/components/marketing/features";
import { ProductPreview } from "@/components/marketing/product-preview";
import { FinalCta } from "@/components/marketing/final-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Philosophy />
      <HowItWorks />
      <Features />
      <ProductPreview />
      <FinalCta />
    </>
  );
}
