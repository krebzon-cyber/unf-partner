import { landing } from "@/content/landing";
import { Container } from "../Container";

export function Industries() {
  const { title, items } = landing.industries;

  return (
    <section className="py-16 md:py-24">
      <Container>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-ink max-w-2xl">
          {title}
        </h2>

        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {items.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-line bg-surface p-6 md:p-8"
            >
              <h3 className="font-display text-xl md:text-2xl text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-mute leading-relaxed">{item.body}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
