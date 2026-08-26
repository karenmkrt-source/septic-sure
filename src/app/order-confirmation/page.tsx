import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { contact } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Order Confirmation",
  robots: { index: false, follow: false },
};

const methodLabels: Record<string, string> = {
  cod: "Cash on Delivery",
  razorpay: "Online Payment",
};

export default async function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; method?: string }>;
}) {
  const { order, method } = await searchParams;
  const methodLabel = method ? methodLabels[method] : undefined;

  return (
    <Container className="flex flex-col items-center gap-4 py-20 text-center sm:py-28">
      <CheckCircle2 className="h-16 w-16 text-leaf-600" aria-hidden="true" />
      <h1 className="text-3xl font-extrabold text-navy-900">Order Received</h1>
      <p className="max-w-md text-navy-600">
        Thank you for your order. {order && <>Your reference number is <span className="font-semibold text-navy-900">{order}</span>.</>}{" "}
        {methodLabel && <>Payment method: {methodLabel}.</>}
      </p>
      <p className="max-w-md text-sm text-navy-500">
        A confirmation will be sent to your email. For any questions, contact
        us at {contact.customerCareEmail} or {contact.customerCarePhone}.
      </p>
      <Button href="/" size="lg">
        Back to Home
      </Button>
    </Container>
  );
}
