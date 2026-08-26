import Image from "next/image";
import { ShieldCheck, Wind, Droplets, Layers } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const indicators = [
  { label: "Helps Reduce Sludge", icon: Layers },
  { label: "Controls Foul Odour", icon: Wind },
  { label: "Helps Prevent Overflow", icon: Droplets },
  { label: "Safe for Septic Tanks & Pipes", icon: ShieldCheck },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-gradient">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-aqua-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-leaf-100/50 blur-3xl"
      />
      <Container className="relative grid grid-cols-1 items-center gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <span className="inline-block rounded-full bg-aqua-100 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-aqua-800">
            Bacteria + Enzyme Formula
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">
            Smarter Care for Your Septic Tank
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-700">
            Septic Sure uses beneficial bacteria and enzymes to support the
            natural breakdown of organic waste, control foul odour and
            maintain a healthier septic system.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/product" size="lg">
              Buy Septic Sure
            </Button>
            <Button href="#how-it-works" variant="outline" size="lg">
              See How It Works
            </Button>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {indicators.map(({ label, icon: IndicatorIcon }) => (
              <div
                key={label}
                className="flex flex-col items-start gap-2 rounded-2xl border border-navy-100 bg-white/70 p-3 shadow-sm backdrop-blur"
              >
                <IndicatorIcon className="h-5 w-5 text-aqua-700" aria-hidden="true" />
                <dt className="text-xs font-semibold leading-snug text-navy-800">
                  {label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-gradient-to-br from-aqua-200 to-aqua-50 blur-2xl"
          />
          <div className="relative animate-float">
            <Image
              src="/images/pouch-front.png"
              alt="Septic Sure Bio-Active Septic Tank Treatment Powder, 250 g pouch"
              width={772}
              height={1024}
              priority
              sizes="(min-width: 1024px) 420px, 80vw"
              className="relative z-10 mx-auto h-auto w-full drop-shadow-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-4 left-1/2 h-8 w-2/3 -translate-x-1/2 rounded-full bg-navy-900/15 blur-xl"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
