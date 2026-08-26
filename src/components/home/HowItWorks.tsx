import { ArrowRight } from "lucide-react";
import { howItWorks } from "@/data/siteContent";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-water-gradient py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="The Science, Simply Put"
          title={howItWorks.heading}
          description={howItWorks.intro}
        />

        <div className="mt-14 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center">
          {howItWorks.stages.map((stage, index) => (
            <div key={stage.title} className="flex flex-1 items-center gap-4">
              <div className="flex flex-1 flex-col items-center rounded-3xl border border-white bg-white/80 p-6 text-center shadow-card backdrop-blur">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-aqua-600 text-white shadow-soft">
                  <Icon name={stage.icon} className="h-7 w-7" />
                </div>
                <h3 className="mt-4 text-base font-bold text-navy-900">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {stage.description}
                </p>
              </div>
              {index < howItWorks.stages.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="hidden h-6 w-6 flex-shrink-0 text-aqua-600 lg:block"
                />
              )}
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-navy-500">
          {howItWorks.disclaimer}
        </p>
      </Container>
    </section>
  );
}
