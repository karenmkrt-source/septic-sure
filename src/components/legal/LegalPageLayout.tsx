import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import { Container } from "@/components/ui/Container";

export function LegalPageLayout({
  title,
  updatedNote = "[VERIFY BEFORE LAUNCH: Last updated date]",
  children,
}: {
  title: string;
  updatedNote?: string;
  children: ReactNode;
}) {
  return (
    <Container className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-extrabold text-navy-900">{title}</h1>
        <p className="mt-2 text-sm text-navy-500">{updatedNote}</p>

        <div
          role="note"
          className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0" aria-hidden="true" />
          <p>
            This page is an editable template, not finalized legal advice. Have it
            reviewed by a qualified professional and update all bracketed
            placeholders before publishing.
          </p>
        </div>

        <div className="prose prose-navy mt-8 max-w-none space-y-6 text-sm leading-relaxed text-navy-700 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy-900 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
          {children}
        </div>
      </div>
    </Container>
  );
}
