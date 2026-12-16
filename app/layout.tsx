import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { siteUrl } from "@/data/site";
import { Footer } from "@/components/contact";
import { HolidayDecor, HolidayGreeting } from "@/components/holiday"; // коледна украса — вкл./изкл. в data/holiday.ts
import { Nav } from "@/components/nav";
import { Providers } from "@/components/providers";

const title = "Реклама в Национална телевизия БГ+ | Цени, пакети и спонсорство";
const description =
  "Рекламирайте в Национална телевизия БГ+. Телевизионни рекламни клипове, спонсорство, интервюта и корпоративни репортажи. Получете индивидуална оферта.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | ТВ БГ+" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "bg_BG",
    url: "/",
    siteName: "Национална телевизия БГ+",
    title,
    description,
    images: [{ url: "/media/studio.jpg", width: 1290, height: 860, alt: "Студио на ТВ БГ+" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/media/studio.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bg">
      <body>
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
          >
            Към съдържанието
          </a>
          <Nav />
          {children}
          <HolidayGreeting />
          <Footer />
          <HolidayDecor />
        </Providers>
      </body>
    </html>
  );
}
