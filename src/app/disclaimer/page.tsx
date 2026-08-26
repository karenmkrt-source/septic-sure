import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { brand } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Product Disclaimer",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <LegalPageLayout title="Product Disclaimer">
      <h2>Intended Use</h2>
      <p>
        {brand.name} Bio-Active Septic Tank Treatment Powder is intended for
        regular biological maintenance of septic systems. It is designed to
        support the natural breakdown of organic waste, help control foul
        odour and help maintain a healthier septic system.
      </p>

      <h2>Not a Substitute for Professional Service</h2>
      <p>
        This product is not a substitute for professional septic-tank
        inspection, pumping or repair. It does not guarantee that a septic
        tank will never overflow, and does not eliminate the need for
        periodic professional pumping where required. If your septic tank is
        actively overflowing, showing signs of structural damage, or you are
        unsure of its condition, consult a qualified septic-service
        professional promptly.
      </p>

      <h2>No Fabricated Claims</h2>
      <p>
        We do not claim specific certifications, laboratory results,
        guaranteed performance periods or environmental outcomes unless
        explicitly verified and stated on the product label. Any such details
        referenced elsewhere on this website are placeholders pending
        confirmation.
      </p>

      <h2>Usage Responsibility</h2>
      <p>
        Always follow the dosage and usage instructions printed on the
        product label. Keep out of reach of children, avoid contact with
        eyes, do not ingest, and wash hands after use.
      </p>

      <h2>Results May Vary</h2>
      <p>
        Results depend on factors such as household usage patterns, existing
        tank condition, and consistency of application. Individual results
        may vary.
      </p>
    </LegalPageLayout>
  );
}
