import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { brand, contact, legalIdentifiers } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <LegalPageLayout title="Terms & Conditions">
      <p>
        These Terms & Conditions govern your use of this website and the
        purchase of products from {brand.name}. By using this website or
        placing an order, you agree to these terms.
      </p>

      <h2>Company Information</h2>
      <ul>
        <li>Legal name: {brand.legalName}</li>
        <li>GSTIN: {legalIdentifiers.gstin}</li>
        <li>Registered address: {contact.registeredAddress.line1}, {contact.registeredAddress.city}, {contact.registeredAddress.state} {contact.registeredAddress.pincode}</li>
      </ul>

      <h2>Product Information</h2>
      <p>
        We aim to describe our products as accurately as possible. Dosage,
        usage instructions and formulation details printed on the product
        label take precedence over website content in the event of any
        discrepancy.
      </p>

      <h2>Orders & Payment</h2>
      <p>
        Orders are confirmed once payment is received (for prepaid orders) or
        once a Cash on Delivery order is accepted. We reserve the right to
        cancel any order due to stock unavailability, pricing errors or
        suspected fraud.
      </p>

      <h2>Pricing</h2>
      <p>
        All prices are listed in Indian Rupees (INR) and are inclusive of
        applicable taxes unless stated otherwise. [VERIFY BEFORE LAUNCH: Confirm
        final pricing and tax treatment.]
      </p>

      <h2>Intended Use & Limitation of Liability</h2>
      <p>
        Septic Sure is intended for regular septic-system maintenance as
        described on our packaging and website. It is not a substitute for
        professional septic-tank inspection, pumping or repair. To the
        maximum extent permitted by law, {brand.name} is not liable for
        damages arising from misuse, or from reliance on this product in
        place of professional servicing where that is required.
      </p>

      <h2>Intellectual Property</h2>
      <p>
        All content on this website, including text, graphics, logos and
        product imagery, is the property of {brand.name} or its licensors and
        may not be used without permission.
      </p>

      <h2>Governing Law</h2>
      <p>
        These terms are governed by the laws of India. [VERIFY BEFORE LAUNCH:
        Confirm jurisdiction for dispute resolution with legal counsel.]
      </p>

      <h2>Contact Us</h2>
      <p>
        Questions about these terms can be sent to{" "}
        <a href={`mailto:${contact.customerCareEmail}`}>{contact.customerCareEmail}</a>.
      </p>
    </LegalPageLayout>
  );
}
