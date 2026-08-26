import { Hero } from "@/components/home/Hero";
import { ProblemSection } from "@/components/home/ProblemSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Benefits } from "@/components/home/Benefits";
import { HowToUse } from "@/components/home/HowToUse";
import { SuitableApplications } from "@/components/home/SuitableApplications";
import { ProductTeaser } from "@/components/home/ProductTeaser";
import { Comparison } from "@/components/home/Comparison";
import { TrustSection } from "@/components/home/TrustSection";
import { FAQSection } from "@/components/home/FAQSection";
import { ContactSection } from "@/components/home/ContactSection";
import { faqSchema, productSchema } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema()) }}
      />
      <Hero />
      <ProblemSection />
      <HowItWorks />
      <Benefits />
      <HowToUse />
      <SuitableApplications />
      <ProductTeaser />
      <Comparison />
      <TrustSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
