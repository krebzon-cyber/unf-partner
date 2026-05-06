import { landing } from "@/content/landing";
import { Container } from "../Container";

export function Testimonials() {
  const { title, subtitle, items, sourceCta } = landing.testimonials;

  return (
    <section className="py-12 md:py-16 border-y border-line bg-soft/30">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl md:text-3xl text-ink">
              {title}
            </h2>
            <p className="mt-2 text-mute">{subtitle}</p>
          </div>
          <a
            href={sourceCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-accent-strong hover:text-ink shrink-0"
          >
            {sourceCta.label}
          </a>
        </div>

        <div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {items.map((review) => (
            <figure
              key={review.author + review.date}
              className="flex flex-col rounded-2xl border border-line bg-surface p-6 shadow-[var(--shadow-soft)]"
            >
              <div
                className="text-accent text-sm tracking-widest"
                aria-label={`${review.rating} из 5`}
              >
                {"★".repeat(review.rating)}
              </div>
              <blockquote className="mt-4 flex-1 text-base md:text-lg text-ink leading-relaxed">
                «{review.text}»
              </blockquote>
              <figcaption className="mt-6 pt-4 border-t border-line/70 text-sm">
                <div className="font-medium text-ink">{review.author}</div>
                <div className="text-faint">
                  {review.date} · {review.category}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
