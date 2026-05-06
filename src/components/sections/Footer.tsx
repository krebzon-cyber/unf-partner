import { landing } from "@/content/landing";
import { Container } from "../Container";

export function Footer() {
  const { description, contacts, legal, copyright } = landing.footer;

  return (
    <footer className="border-t border-line py-12 md:py-16">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-8 md:gap-12">
          <div>
            <div className="font-display text-xl font-bold text-ink">
              {landing.header.logo}
            </div>
            <p className="mt-3 text-sm text-mute leading-relaxed max-w-xs">
              {description}
            </p>
          </div>

          <div>
            <div className="text-sm uppercase tracking-widest text-faint">
              Контакты
            </div>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
              {contacts.map((c) => (
                <li
                  key={c.label}
                  className="flex items-baseline gap-2 text-sm"
                >
                  <span className="text-faint w-20 shrink-0">{c.label}</span>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      c.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="text-ink hover:text-accent-strong transition-colors"
                  >
                    {c.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-line/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-faint">
          <span>{legal}</span>
          <span>{copyright}</span>
        </div>
      </Container>
    </footer>
  );
}
