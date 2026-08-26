import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { contact, shippingInfo } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Shipping Policy",
  alternates: { canonical: "/shipping-policy" },
};

export default function ShippingPolicyPage() {
  return (
    <LegalPageLayout title="Shipping Policy">
      <h2>Dispatch & Delivery Timelines</h2>
      <p>{shippingInfo.estimate}</p>

      <h2>Shipping Charges</h2>
      <p>{shippingInfo.charges}</p>

      <h2>Serviceable Areas</h2>
      <p>
        [VERIFY BEFORE LAUNCH: List serviceable pin codes / regions, or state
        that delivery is available pan-India via our logistics partners.]
      </p>

      <h2>Order Tracking</h2>
      <p>
        [VERIFY BEFORE LAUNCH: Describe how customers will receive tracking
        information, e.g. via email/SMS once the courier partner is
        finalized.]
      </p>

      <h2>Delays</h2>
      <p>
        Delivery timelines are estimates and may be affected by courier
        delays, weather, regional restrictions or incomplete address
        information. We will notify you of any significant delay.
      </p>

      <h2>Contact Us</h2>
      <p>
        For shipping questions, contact{" "}
        <a href={`mailto:${contact.customerCareEmail}`}>{contact.customerCareEmail}</a> or
        call {contact.customerCarePhone}.
      </p>
    </LegalPageLayout>
  );
}
