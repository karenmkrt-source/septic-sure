"use client";

import { CheckCircle2, AlertCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { FormStatus } from "@/lib/types";

type Errors = Partial<Record<"name" | "email" | "message" | "reason", string>>;

const reasons = [
  { value: "general", label: "General Question" },
  { value: "order-support", label: "Order Support" },
  { value: "business", label: "Business Enquiry" },
];

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Errors>({});

  function validate(formData: FormData): Errors {
    const nextErrors: Errors = {};
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (name.length < 2) nextErrors.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.length < 10) {
      nextErrors.message = "Please share a few more details (at least 10 characters).";
    }
    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const nextErrors = validate(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      // No backend is configured in this starter. Replace this block with a
      // call to your email/CRM API route once one is available.
      await new Promise((resolve) => setTimeout(resolve, 600));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 rounded-3xl border border-leaf-200 bg-leaf-50 p-8 text-center"
      >
        <CheckCircle2 className="h-10 w-10 text-leaf-600" aria-hidden="true" />
        <p className="text-lg font-bold text-navy-900">Thank you for reaching out.</p>
        <p className="text-sm text-navy-600">
          Our team will get back to you as soon as possible.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 text-sm font-semibold text-aqua-700 underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-5">
      {status === "error" && Object.keys(errors).length === 0 && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700"
        >
          <AlertCircle className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
          Something went wrong. Please try again.
        </div>
      )}

      <div>
        <label htmlFor="contact-name" className="text-sm font-semibold text-navy-800">
          Full name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-2.5 text-navy-900 focus:border-aqua-500 focus:outline-none focus:ring-2 focus:ring-aqua-200"
        />
        {errors.name && (
          <p id="contact-name-error" className="mt-1 text-xs font-medium text-red-600">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className="text-sm font-semibold text-navy-800">
          Email address
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-2.5 text-navy-900 focus:border-aqua-500 focus:outline-none focus:ring-2 focus:ring-aqua-200"
        />
        {errors.email && (
          <p id="contact-email-error" className="mt-1 text-xs font-medium text-red-600">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-reason" className="text-sm font-semibold text-navy-800">
          Reason for contact
        </label>
        <select
          id="contact-reason"
          name="reason"
          defaultValue="general"
          className="mt-1.5 w-full rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-navy-900 focus:border-aqua-500 focus:outline-none focus:ring-2 focus:ring-aqua-200"
        >
          {reasons.map((reason) => (
            <option key={reason.value} value={reason.value}>
              {reason.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="text-sm font-semibold text-navy-800">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className="mt-1.5 w-full rounded-xl border border-navy-200 px-4 py-2.5 text-navy-900 focus:border-aqua-500 focus:outline-none focus:ring-2 focus:ring-aqua-200"
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1 text-xs font-medium text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center rounded-full bg-aqua-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-aqua-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua-700 disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
