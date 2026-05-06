import { landing } from "@/content/landing";
import { Container } from "./Container";

export function Header() {
  const { logo, nav, cta } = landing.header;

  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-canvas/80 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between gap-6">
          <a
            href="#top"
            className="font-display text-xl font-bold text-ink hover:text-accent transition-colors"
          >
            {logo}
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-mute hover:text-ink transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-surface transition-colors hover:bg-accent-strong"
          >
            {cta.label}
          </a>
        </div>
      </Container>
    </header>
  );
}
