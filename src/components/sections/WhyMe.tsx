import { landing } from "@/content/landing";
import { Container } from "../Container";

export function WhyMe() {
  const { title, items } = landing.whyMe;

  return (
    <section id="about" className="py-16 md:py-24">
      <Container>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-ink max-w-2xl">
          {title}
        </h2>

        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 md:gap-y-14">
          {items.map((item) => (
            <div key={item.title} className="border-t border-line pt-6">
              <h3 className="font-display text-xl md:text-2xl text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-mute leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
