import { MessageCircle } from "lucide-react";
import { contact } from "@/data/siteContent";

export function WhatsAppButton({ className = "" }: { className?: string }) {
  const digitsOnly = contact.whatsappNumber.replace(/[^\d]/g, "");
  const hasNumber = digitsOnly.length >= 10;
  const href = hasNumber
    ? `https://wa.me/${digitsOnly}?text=${encodeURIComponent(contact.whatsappMessage)}`
    : undefined;

  return (
    <a
      href={href ?? "/#contact"}
      target={hasNumber ? "_blank" : undefined}
      rel={hasNumber ? "noopener noreferrer" : undefined}
      aria-label="Chat with Septic Sure customer care on WhatsApp"
      className={`inline-flex items-center gap-2 rounded-full bg-leaf-600 px-4 py-2 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-leaf-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-700 ${className}`}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      WhatsApp Us
    </a>
  );
}
