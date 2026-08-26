import { benefits } from "@/data/siteContent";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";

export function Benefits() {
  return (
    <section id="benefits" className="scroll-mt-24 bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Why Septic Sure"
          title="Built for Regular Septic-System Maintenance"
          description="A simple biological routine designed to support your septic tank between professional services."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="group relative overflow-hidden rounded-3xl border border-navy-100 p-6 shadow-sm transition-shadow hover:shadow-card"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf-50 text-leaf-700">
                <Icon name={benefit.icon} className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-navy-900">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">
                {benefit.description}
              </p>
              {"pendingConfirmation" in benefit && benefit.pendingConfirmation && (
                <span className="mt-3 inline-block rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold text-amber-800">
                  Pending confirmation
                </span>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
