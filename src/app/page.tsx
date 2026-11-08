import { ProductDemo } from "@/components/landing/product-demo";
import { Cta } from "@/components/landing/cta";
import { Faq } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { Pricing } from "@/components/landing/pricing";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductDemo />
      <Features />
      <Pricing />
      <Faq />
      <Cta />
    </>
  );
}
