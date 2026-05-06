import { landing } from "@/content/landing";
import { Container } from "../Container";

export function ForWhom() {
  const { title, items } = landing.forWhom;

  return (
    <section id="for-whom" className="py-16 md:py-24">
      <Container>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-ink max-w-2xl">
          {title}
        </h2>

        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {items.map((item, i) => (
            <article
              key={item.title}
              className="rounded-2xl border border-line bg-surface p-6 md:p-8 shadow-[var(--shadow-soft)]"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-display text-3xl md:text-4xl text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-3xl md:text-4xl text-ink leading-tight">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 text-mute leading-relaxed">{item.body}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
