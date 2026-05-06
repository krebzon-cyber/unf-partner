import { landing } from "@/content/landing";
import { Container } from "../Container";

export function Consultation() {
  const { title, subtitle, included, excluded, primaryCta, secondaryCta } =
    landing.consultation;

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="rounded-3xl border border-line bg-surface p-8 md:p-14 lg:p-16 shadow-[var(--shadow-lifted)]">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-ink max-w-3xl">
            {title}
          </h2>
          <p className="mt-6 text-lg md:text-xl text-mute leading-relaxed max-w-3xl">
            {subtitle}
          </p>

          <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <h3 className="text-sm uppercase tracking-widest text-good">
                {included.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {included.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-good/15 text-good text-xs"
                    >
                      ✓
                    </span>
                    <span className="text-ink leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-widest text-faint">
                {excluded.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {excluded.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line text-faint text-xs"
                    >
                      −
                    </span>
                    <span className="text-mute leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 md:mt-12 flex flex-col sm:flex-row gap-3">
            <a
              href={primaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-4 text-base font-medium text-surface shadow-[var(--shadow-soft)] transition-colors hover:bg-accent-strong"
            >
              {primaryCta.label}
            </a>
            <a
              href={secondaryCta.href}
              className="inline-flex items-center justify-center rounded-md border border-line bg-canvas px-6 py-4 text-base font-medium text-ink transition-colors hover:bg-soft"
            >
              {secondaryCta.label}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
