import { landing } from "@/content/landing";
import { Container } from "../Container";

export function Hero() {
  const { eyebrow, title, subtitle, primaryCta, secondaryCta, facts } =
    landing.hero;

  return (
    <section id="top" className="pt-12 md:pt-20 pb-16 md:pb-24">
      <Container>
        <p className="pl-[83px] md:pl-[110px] lg:pl-[138px] text-sm md:text-base text-mute mb-6">
          {eyebrow}
        </p>
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-ink">
            {title}
          </h1>
          <p className="mt-6 md:mt-8 text-lg md:text-xl leading-relaxed text-mute max-w-2xl">
            {subtitle}
          </p>

          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-3">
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
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-line bg-surface px-6 py-4 text-base font-medium text-ink transition-colors hover:bg-soft"
            >
              {secondaryCta.label} →
            </a>
          </div>

          <ul className="mt-10 md:mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-faint">
            {facts.map((fact, i) => (
              <li key={fact} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden className="text-line">
                    ·
                  </span>
                )}
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
