import { landing } from "@/content/landing";
import { Container } from "../Container";

export function Proof() {
  const { title, stats, cta } = landing.proof;

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="rounded-3xl bg-ink text-canvas p-8 md:p-14 lg:p-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-canvas max-w-2xl">
            {title}
          </h2>

          <div className="mt-10 md:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-4xl md:text-5xl lg:text-6xl text-accent leading-none">
                  {stat.value}
                </div>
                <div className="mt-3 text-sm md:text-base text-canvas/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 md:mt-12">
            <a
              href={cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-canvas/10 border border-canvas/20 px-5 py-3 text-sm md:text-base font-medium text-canvas transition-colors hover:bg-canvas/15"
            >
              {cta.label} →
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
