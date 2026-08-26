import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { brand, contact, legalIdentifiers } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Privacy Policy">
      <p>
        This Privacy Policy explains how {legalIdentifiers.manufacturer.startsWith("[")
          ? brand.name
          : legalIdentifiers.manufacturer}{" "}
        (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) collects, uses and protects
        information when you visit this website or purchase our products.
      </p>

      <h2>Information We Collect</h2>
      <ul>
        <li>Contact details you provide, such as name, email address and phone number.</li>
        <li>Shipping and billing information provided at checkout.</li>
        <li>Order history and communications with our customer care team.</li>
        <li>Basic technical data such as browser type and pages visited, for site analytics.</li>
      </ul>

      <h2>How We Use Information</h2>
      <ul>
        <li>To process and deliver orders.</li>
        <li>To respond to customer support and business enquiries.</li>
        <li>To send order-related communication (e.g. dispatch and delivery updates).</li>
        <li>To improve our website and product offering.</li>
      </ul>

      <h2>Payment Information</h2>
      <p>
        Online payments are processed by third-party payment gateways (such as
        Razorpay). We do not store your card, UPI or net-banking credentials
        on our servers.
      </p>

      <h2>Sharing of Information</h2>
      <p>
        We do not sell personal information. Information may be shared with
        logistics and payment partners solely to fulfil your order, or where
        required by law.
      </p>

      <h2>Data Retention & Security</h2>
      <p>
        [VERIFY BEFORE LAUNCH: Confirm data retention periods and security
        practices with your technical/legal team.]
      </p>

      <h2>Your Rights</h2>
      <p>
        You may request access to, correction of, or deletion of your
        personal information by contacting us at{" "}
        <a href={`mailto:${contact.customerCareEmail}`}>{contact.customerCareEmail}</a>.
      </p>

      <h2>Grievance Officer</h2>
      <p>
        In accordance with applicable Indian law, the Grievance Officer for
        this website is:
        <br />
        {contact.grievanceOfficer.name}
        <br />
        Email: {contact.grievanceOfficer.email}
        <br />
        Phone: {contact.grievanceOfficer.phone}
      </p>

      <h2>Contact Us</h2>
      <p>
        {contact.registeredAddress.line1}, {contact.registeredAddress.line2},{" "}
        {contact.registeredAddress.city}, {contact.registeredAddress.state}{" "}
        {contact.registeredAddress.pincode}, {contact.registeredAddress.country}
      </p>
    </LegalPageLayout>
  );
}
