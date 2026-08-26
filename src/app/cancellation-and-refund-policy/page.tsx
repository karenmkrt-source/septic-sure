import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { contact, shippingInfo } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy",
  alternates: { canonical: "/cancellation-and-refund-policy" },
};

export default function CancellationRefundPolicyPage() {
  return (
    <LegalPageLayout title="Cancellation & Refund Policy">
      <h2>Order Cancellation</h2>
      <p>
        Orders can typically be cancelled before they are dispatched. [VERIFY
        BEFORE LAUNCH: Confirm the exact cancellation window and process,
        e.g. &ldquo;within X hours of placing the order&rdquo; via email/phone.]
      </p>

      <h2>Returns</h2>
      <p>
        {shippingInfo.returnWindow} [VERIFY BEFORE LAUNCH: Confirm conditions
        for return eligibility, such as unopened/sealed packaging.]
      </p>

      <h2>Refunds</h2>
      <p>
        [VERIFY BEFORE LAUNCH: Confirm refund method (original payment method
        vs. store credit) and processing timelines.]
      </p>

      <h2>Damaged or Incorrect Items</h2>
      <p>
        If you receive a damaged, defective or incorrect item, please contact
        us within [VERIFY BEFORE LAUNCH: number] days of delivery with photos
        of the product and packaging so we can assist promptly.
      </p>

      <h2>Cash on Delivery Orders</h2>
      <p>
        [VERIFY BEFORE LAUNCH: Confirm cancellation/refund handling
        specifically for Cash on Delivery orders, including any applicable
        charges.]
      </p>

      <h2>Contact Us</h2>
      <p>
        To request a cancellation or return, contact{" "}
        <a href={`mailto:${contact.customerCareEmail}`}>{contact.customerCareEmail}</a> or
        call {contact.customerCarePhone}.
      </p>
    </LegalPageLayout>
  );
}
