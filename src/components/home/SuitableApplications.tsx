import { suitableApplications } from "@/data/siteContent";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";

export function SuitableApplications() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Where It Fits"
          title="Suitable for a Wide Range of Properties"
          description="From individual homes to institutional and commercial premises using septic systems."
        />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {suitableApplications.map((application) => (
            <div
              key={application.title}
              className="flex flex-col items-center gap-3 rounded-2xl border border-navy-100 bg-navy-50/30 p-5 text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-white">
                <Icon name={application.icon} className="h-6 w-6" />
              </div>
              <p className="text-sm font-semibold text-navy-800">{application.title}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
