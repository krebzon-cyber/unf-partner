import { landing } from "@/content/landing";
import { Container } from "../Container";

export function Services() {
  const { title, items, note } = landing.services;

  return (
    <section id="services" className="py-16 md:py-24 bg-soft/40">
      <Container>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-ink max-w-2xl">
          {title}
        </h2>

        <div
          id="pricing"
          className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6"
        >
          {items.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-2xl border border-line bg-surface p-6 md:p-8 shadow-[var(--shadow-soft)]"
            >
              <h3 className="font-display text-xl md:text-2xl text-ink">
                {item.title}
              </h3>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-3xl md:text-4xl text-accent">
                  {item.price}
                </span>
              </div>
              <p className="mt-1 text-sm text-faint">{item.priceNote}</p>
              <p className="mt-5 text-mute leading-relaxed">{item.body}</p>
            </article>
          ))}
        </div>

        <p className="mt-8 md:mt-10 text-sm md:text-base text-faint max-w-2xl">
          {note}
        </p>
      </Container>
    </section>
  );
}
