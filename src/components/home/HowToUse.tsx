import { Info } from "lucide-react";
import { product, usageSteps } from "@/data/siteContent";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";

export function HowToUse() {
  return (
    <section id="how-to-use" className="scroll-mt-24 bg-navy-50/40 py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Simple by Design"
          title="How to Use Septic Sure"
          description="Three easy steps fit into any household routine."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {usageSteps.map((step) => (
            <div
              key={step.step}
              className="relative flex flex-col items-center rounded-3xl bg-white p-8 text-center shadow-card"
            >
              <span className="absolute left-6 top-6 text-4xl font-extrabold text-navy-100">
                0{step.step}
              </span>
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-aqua-600 text-white">
                <Icon name={step.icon} className="h-8 w-8" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-navy-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-2xl">
          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-navy-100 bg-white p-5 text-sm text-navy-700 sm:grid-cols-2">
            <div>
              <p className="font-semibold text-navy-900">Initial use</p>
              <p className="mt-1 text-navy-600">{product.dosage.initialUse}</p>
            </div>
            <div>
              <p className="font-semibold text-navy-900">Regular use</p>
              <p className="mt-1 text-navy-600">{product.dosage.regularUse}</p>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-3 rounded-2xl bg-aqua-50 p-4 text-sm text-aqua-900">
            <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-aqua-700" aria-hidden="true" />
            <p className="font-medium">{product.dosage.note}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
