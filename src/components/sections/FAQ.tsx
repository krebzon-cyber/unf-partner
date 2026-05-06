import { landing } from "@/content/landing";
import { Container } from "../Container";

export function FAQ() {
  const { title, items } = landing.faq;

  return (
    <section id="faq" className="py-16 md:py-24">
      <Container>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-ink max-w-2xl">
          {title}
        </h2>

        <div className="mt-10 md:mt-14 max-w-3xl">
          {items.map((item, i) => (
            <details
              key={item.q}
              className="group border-b border-line py-5"
              open={i === 0}
            >
              <summary className="flex cursor-pointer items-start justify-between gap-6 list-none">
                <span className="font-display text-lg md:text-xl text-ink">
                  {item.q}
                </span>
                <span
                  aria-hidden
                  className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-mute text-lg leading-none transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 text-mute leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
