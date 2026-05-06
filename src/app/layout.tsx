import type { Metadata } from "next";
import { Inter, PT_Serif } from "next/font/google";
import "./globals.css";
import {
  EMAIL,
  PHONE_TEL,
  PROFI_URL,
  TELEGRAM_URL,
} from "@/content/landing";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const ptSerif = PT_Serif({
  variable: "--font-pt-serif",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "УНФ Партнёр — настройка и доработка 1С:УНФ",
  description:
    "Один специалист ведёт задачу по 1С:УНФ от первого контакта до результата. Без бюрократии, по этапам. №1 по числу положительных отзывов в нише на profi.ru. Бесплатная консультация 30 минут.",
  keywords: [
    "1С УНФ",
    "1С:УНФ",
    "Управление нашей фирмой",
    "настройка 1С УНФ",
    "доработка 1С УНФ",
    "внедрение 1С УНФ",
    "программист 1С УНФ",
  ],
  authors: [{ name: "Евгений Криволапов" }],
  applicationName: "УНФ Партнёр",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    title: "УНФ Партнёр — настройка и доработка 1С:УНФ",
    description:
      "Один специалист ведёт задачу по 1С:УНФ от первого контакта до результата. №1 по числу положительных отзывов в нише на profi.ru. Бесплатная консультация 30 минут.",
    siteName: "УНФ Партнёр",
  },
  twitter: {
    card: "summary_large_image",
    title: "УНФ Партнёр — настройка и доработка 1С:УНФ",
    description:
      "Один специалист ведёт задачу по 1С:УНФ от первого контакта до результата. Бесплатная консультация 30 минут.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "УНФ Партнёр",
  description:
    "Настройка, доработка и внедрение 1С:Управление нашей фирмой (1С:УНФ) для малого бизнеса. Работаю удалённо, по всей России.",
  url: "https://unf-partner.ru",
  email: EMAIL,
  telephone: PHONE_TEL,
  areaServed: { "@type": "Country", name: "Россия" },
  serviceType: "Настройка и доработка 1С:УНФ",
  provider: {
    "@type": "Person",
    name: "Евгений Криволапов",
  },
  sameAs: [PROFI_URL, TELEGRAM_URL],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} ${ptSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2.5 focus:font-medium focus:text-surface"
        >
          Перейти к содержимому
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
