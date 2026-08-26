import { Check, X } from "lucide-react";
import { comparison } from "@/data/siteContent";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Comparison() {
  return (
    <section className="bg-navy-50/40 py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow="The Bigger Picture" title={comparison.heading} />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-navy-100 bg-white p-8">
            <h3 className="text-lg font-bold text-navy-900">
              {comparison.columns.reactive.title}
            </h3>
            <ul className="mt-5 space-y-4">
              {comparison.columns.reactive.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-navy-600">
                  <X className="mt-0.5 h-4 w-4 flex-shrink-0 text-navy-300" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border-2 border-aqua-500 bg-white p-8 shadow-soft">
            <h3 className="text-lg font-bold text-navy-900">
              {comparison.columns.maintenance.title}
            </h3>
            <ul className="mt-5 space-y-4">
              {comparison.columns.maintenance.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-navy-700">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-aqua-600" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
