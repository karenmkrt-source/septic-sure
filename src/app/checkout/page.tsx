"use client";

import Script from "next/script";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AlertCircle, Lock, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatInr } from "@/lib/format";
import { brand, contact, paymentMethods, shippingInfo } from "@/data/siteContent";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

type FieldErrors = Partial<
  Record<"name" | "phone" | "email" | "address" | "city" | "state" | "pincode", string>
>;

const availablePaymentMethods = [
  paymentMethods.razorpay.enabled && { key: "razorpay" as const, label: paymentMethods.razorpay.label },
  paymentMethods.cod.enabled && { key: "cod" as const, label: paymentMethods.cod.label },
  paymentMethods.whatsappOrder.enabled && {
    key: "whatsapp" as const,
    label: paymentMethods.whatsappOrder.label,
  },
].filter((method): method is { key: "razorpay" | "cod" | "whatsapp"; label: string } =>
  Boolean(method)
);

export default function CheckoutPage() {
  const { items, subtotal, clearCart, isHydrated } = useCart();
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState(
    availablePaymentMethods[0]?.key ?? "cod"
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isHydrated && items.length === 0) {
    return (
      <Container className="flex flex-col items-center gap-4 py-24 text-center">
        <ShoppingBag className="h-14 w-14 text-navy-200" aria-hidden="true" />
        <h1 className="text-2xl font-bold text-navy-900">Your cart is empty</h1>
        <p className="max-w-sm text-navy-600">
          Add Septic Sure to your cart before checking out.
        </p>
        <Button href="/product" size="lg">
          Shop Septic Sure
        </Button>
      </Container>
    );
  }

  function validate(formData: FormData): FieldErrors {
    const nextErrors: FieldErrors = {};
    const get = (key: string) => String(formData.get(key) ?? "").trim();

    if (get("name").length < 2) nextErrors.name = "Please enter your full name.";
    if (!/^[0-9+\s-]{10,15}$/.test(get("phone")))
      nextErrors.phone = "Please enter a valid phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email")))
      nextErrors.email = "Please enter a valid email address.";
    if (get("address").length < 5) nextErrors.address = "Please enter your delivery address.";
    if (get("city").length < 2) nextErrors.city = "Please enter your city.";
    if (get("state").length < 2) nextErrors.state = "Please enter your state.";
    if (!/^\d{6}$/.test(get("pincode"))) nextErrors.pincode = "Please enter a valid 6-digit PIN code.";

    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const nextErrors = validate(formData);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const name = String(formData.get("name"));
    const phone = String(formData.get("phone"));
    const email = String(formData.get("email"));
    const address = String(formData.get("address"));
    const city = String(formData.get("city"));
    const state = String(formData.get("state"));
    const pincode = String(formData.get("pincode"));

    if (paymentMethod === "cod") {
      const orderId = `SS-${Date.now().toString().slice(-8)}`;
      clearCart();
      router.push(`/order-confirmation?method=cod&order=${orderId}`);
      return;
    }

    if (paymentMethod === "whatsapp") {
      const digitsOnly = contact.whatsappNumber.replace(/[^\d]/g, "");
      const itemLines = items
        .map((item) => `- ${item.name} x${item.quantity}`)
        .join("%0A");
      const message = `Hi ${brand.name}, I'd like to place an order:%0A${itemLines}%0A%0AName: ${name}%0APhone: ${phone}%0AAddress: ${address}, ${city}, ${state} ${pincode}`;
      const href =
        digitsOnly.length >= 10
          ? `https://wa.me/${digitsOnly}?text=${message}`
          : "/#contact";
      window.open(href, "_blank", "noopener,noreferrer");
      return;
    }

    if (paymentMethod === "razorpay") {
      setIsSubmitting(true);
      try {
        const response = await fetch("/api/razorpay/create-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount: subtotal }),
        });
        const data = await response.json();

        if (!response.ok) {
          setSubmitError(
            data?.error ??
              "Online payment is not available right now. Please choose Cash on Delivery or order via WhatsApp."
          );
          setIsSubmitting(false);
          return;
        }

        const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
        if (!keyId || !window.Razorpay) {
          setSubmitError("Payment gateway is not ready. Please try again in a moment.");
          setIsSubmitting(false);
          return;
        }

        const razorpay = new window.Razorpay({
          key: keyId,
          amount: data.order.amount,
          currency: data.order.currency,
          order_id: data.order.id,
          name: brand.name,
          description: "Septic Sure order",
          prefill: { name, email, contact: phone },
          notes: { address: `${address}, ${city}, ${state} ${pincode}` },
          theme: { color: "#15879a" },
          handler: (paymentResponse: { razorpay_payment_id: string }) => {
            clearCart();
            router.push(
              `/order-confirmation?method=razorpay&order=${paymentResponse.razorpay_payment_id}`
            );
          },
          modal: {
            ondismiss: () => setIsSubmitting(false),
          },
        });
        razorpay.open();
      } catch {
        setSubmitError("Something went wrong starting the payment. Please try again.");
        setIsSubmitting(false);
      }
    }
  }

  return (
    <Container className="py-12 sm:py-16">
      {paymentMethods.razorpay.enabled && (
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      )}
      <h1 className="text-3xl font-extrabold text-navy-900">Checkout</h1>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3">
        <form onSubmit={handleSubmit} noValidate className="space-y-5 lg:col-span-2">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Full name" name="name" autoComplete="name" error={errors.name} />
            <Field label="Phone number" name="phone" autoComplete="tel" error={errors.phone} />
          </div>
          <Field label="Email address" name="email" type="email" autoComplete="email" error={errors.email} />
          <Field label="Delivery address" name="address" autoComplete="street-address" error={errors.address} />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <Field label="City" name="city" autoComplete="address-level2" error={errors.city} />
            <Field label="State" name="state" autoComplete="address-level1" error={errors.state} />
            <Field label="PIN code" name="pincode" autoComplete="postal-code" error={errors.pincode} />
          </div>

          <fieldset className="rounded-2xl border border-navy-200 p-4">
            <legend className="px-1 text-sm font-semibold text-navy-800">Payment method</legend>
            <div className="mt-2 space-y-2">
              {availablePaymentMethods.map((method) => (
                <label
                  key={method.key}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-navy-100 p-3 text-sm text-navy-700 has-[:checked]:border-aqua-500 has-[:checked]:bg-aqua-50"
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.key}
                    checked={paymentMethod === method.key}
                    onChange={() => setPaymentMethod(method.key)}
                    className="h-4 w-4 text-aqua-600 focus:ring-aqua-500"
                  />
                  {method.label}
                </label>
              ))}
            </div>
            {paymentMethods.cod.enabled && paymentMethod === "cod" && (
              <p className="mt-3 text-xs text-navy-500">{paymentMethods.cod.note}</p>
            )}
          </fieldset>

          {submitError && (
            <div role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
              {submitError}
            </div>
          )}

          <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Processing…" : "Place Order"}
          </Button>
          <p className="flex items-center gap-1.5 text-xs text-navy-500">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Your information is used only to
            process this order.
          </p>
        </form>

        <div className="h-fit rounded-3xl border border-navy-100 bg-navy-50/40 p-6">
          <h2 className="text-lg font-bold text-navy-900">Order Summary</h2>
          <ul className="mt-4 space-y-3">
            {items.map((item) => (
              <li key={item.slug} className="flex justify-between text-sm text-navy-700">
                <span>
                  {item.name} &times; {item.quantity}
                </span>
                <span className="font-semibold">
                  {formatInr(item.unitPrice ? item.unitPrice * item.quantity : null)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-navy-200 pt-4 text-sm text-navy-600">
            <span>Shipping</span>
            <span>{shippingInfo.charges}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-base font-bold text-navy-900">
            <span>Total</span>
            <span>{formatInr(subtotal || null)}</span>
          </div>
        </div>
      </div>
    </Container>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={`checkout-${name}`} className="text-sm font-semibold text-navy-800">
        {label}
      </label>
      <input
        id={`checkout-${name}`}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `checkout-${name}-error` : undefined}
        className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-2.5 text-navy-900 focus:border-aqua-500 focus:outline-none focus:ring-2 focus:ring-aqua-200"
      />
      {error && (
        <p id={`checkout-${name}-error`} className="mt-1 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
