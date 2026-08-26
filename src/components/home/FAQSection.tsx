import { faqs } from "@/data/siteContent";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";

export function FAQSection() {
  return (
    <section id="faq" className="scroll-mt-24 bg-navy-50/40 py-16 sm:py-24">
      <Container className="max-w-4xl">
        <SectionHeading eyebrow="Frequently Asked" title="Questions About Septic Sure" />
        <div className="mt-10">
          <Accordion items={faqs} />
        </div>
      </Container>
    </section>
  );
}
