import { warningSignsSection } from "@/data/siteContent";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";

export function ProblemSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Know the Signs"
          title={warningSignsSection.heading}
          description={warningSignsSection.intro}
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {warningSignsSection.signs.map((sign) => (
            <div
              key={sign.title}
              className="rounded-3xl border border-navy-100 bg-navy-50/40 p-6 shadow-sm transition-shadow hover:shadow-card"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-white">
                <Icon name={sign.icon} className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-navy-900">{sign.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">
                {sign.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
