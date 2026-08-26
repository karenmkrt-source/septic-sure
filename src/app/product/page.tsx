import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ProductDetail } from "@/components/product/ProductDetail";
import { product, seoDefaults } from "@/data/siteContent";
import { breadcrumbSchema, productSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: product.name,
  description: seoDefaults.defaultDescription,
  alternates: { canonical: "/product" },
  openGraph: {
    title: product.name,
    description: seoDefaults.defaultDescription,
    images: [{ url: product.images.front }],
  },
};

export default function ProductPage() {
  return (
    <div className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Product", url: "/product" },
            ])
          ),
        }}
      />
      <Container>
        <ProductDetail />
      </Container>
    </div>
  );
}
