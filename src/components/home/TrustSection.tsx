import { reviews, trustIndicators } from "@/data/siteContent";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";

export function TrustSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Why Trust Septic Sure" title="Built on Transparency, Not Hype" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {trustIndicators.map((item) => (
            <div key={item.title} className="rounded-2xl border border-navy-100 p-5 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-aqua-50 text-aqua-700">
                <Icon name={item.icon} className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-sm font-bold text-navy-900">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-navy-600">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Verified customer reviews will appear here once collected. */}
        {reviews.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {reviews.map((review) => (
              <div key={review.author} className="rounded-2xl border border-navy-100 p-6">
                <p className="text-sm text-navy-700">&ldquo;{review.text}&rdquo;</p>
                <p className="mt-3 text-xs font-semibold text-navy-500">
                  {review.author} &middot; {review.date}
                </p>
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
