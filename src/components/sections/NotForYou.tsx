import { landing } from "@/content/landing";
import { Container } from "../Container";

export function NotForYou() {
  const { title, items } = landing.notForYou;

  return (
    <section className="py-16 md:py-24 bg-soft/40">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-8 md:gap-12">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-ink">
            {title}
          </h2>

          <ul className="space-y-4 md:space-y-5">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-4 border-b border-line/70 pb-4 last:border-b-0"
              >
                <span
                  aria-hidden
                  className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line text-faint"
                >
                  ✕
                </span>
                <span className="text-base md:text-lg text-ink leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
