import { brand, contact, faqs, product, seoDefaults } from "@/data/siteContent";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.name,
    url: seoDefaults.siteUrl,
    logo: `${seoDefaults.siteUrl}/images/pouch-front.png`,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: contact.customerCareEmail,
      areaServed: "IN",
    },
  };
}

export function productSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.formulationDescription,
    image: `${seoDefaults.siteUrl}${product.images.front}`,
    brand: {
      "@type": "Brand",
      name: brand.name,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: product.price.currency,
      price: product.price.amount ?? undefined,
      availability: "https://schema.org/InStock",
      url: `${seoDefaults.siteUrl}/product`,
    },
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${seoDefaults.siteUrl}${item.url}`,
    })),
  };
}
