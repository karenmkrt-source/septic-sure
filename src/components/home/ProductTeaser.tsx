import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductDetail } from "@/components/product/ProductDetail";

export function ProductTeaser() {
  return (
    <section id="product" className="scroll-mt-24 bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="The Product"
          title="Septic Sure Bio-Active Septic Tank Treatment Powder"
          description="Everything you need to know before you buy."
        />
        <div className="mt-12">
          <ProductDetail />
        </div>
      </Container>
    </section>
  );
}
