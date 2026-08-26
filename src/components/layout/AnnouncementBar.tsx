import { MessageCircle } from "lucide-react";
import { announcementBar, contact } from "@/data/siteContent";

export function AnnouncementBar() {
  const digitsOnly = contact.whatsappNumber.replace(/[^\d]/g, "");
  const hasNumber = digitsOnly.length >= 10;
  const href = hasNumber
    ? `https://wa.me/${digitsOnly}?text=${encodeURIComponent(contact.whatsappMessage)}`
    : "/#contact";

  return (
    <div className="bg-navy-900 text-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-1.5 px-4 py-2 text-center sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <p className="text-xs font-medium tracking-wide sm:text-sm">
          {announcementBar.message}
        </p>
        <a
          href={href}
          target={hasNumber ? "_blank" : undefined}
          rel={hasNumber ? "noopener noreferrer" : undefined}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-aqua-200 underline-offset-4 hover:underline sm:text-sm"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          {announcementBar.ctaLabel}
        </a>
      </div>
    </div>
  );
}
