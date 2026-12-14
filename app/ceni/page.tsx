import type { Metadata } from "next";
import { Calculator } from "@/components/calculator";
import { Contact } from "@/components/contact";
import { PageHeader } from "@/components/page-header";
import { Packages, PriceList, Sponsorships } from "@/components/pricing";
import { ZoomText } from "@/components/zoom-text";
import { adPackages, formatPrice } from "@/data/pricing";

export const metadata: Metadata = {
  title: "Цени за реклама, пакети и калкулатор",
  description:
    "Рекламни пакети, калкулатор за телевизионна кампания, спонсорство на предавания и пълен ценоразпис на Национална телевизия БГ+.",
  alternates: { canonical: "/ceni" },
};

const minPackage = Math.min(...adPackages.map((p) => p.price));

export default function CeniPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Цени"
        title="Реклама в БГ+. Ясни цени."
        sub="Рекламни пакети, калкулатор за кампания, спонсорство на предавания и пълен ценоразпис. Всички цени са без ДДС."
        links={[
          { href: "#paketi", label: "Рекламни пакети" },
          { href: "#kalkulator", label: "Калкулатор" },
          { href: "#sponsorstvo", label: "Спонсорство" },
          { href: "#cenorazpis", label: "Ценоразпис" },
        ]}
      />
      <ZoomText id="paketi-title" text="Вашият бранд. В ефир." sub={`Рекламни пакети от ${formatPrice(minPackage)} на месец.`} />
      <Packages />
      <ZoomText id="kalkulator-title" text="Сглобете кампанията си." sub="Изберете излъчванията и вижте цената веднага." tone="white" />
      <Calculator />
      <ZoomText id="sponsorstvo-title" text="Повече от реклама." sub="Спонсорство на предавания с истории, които вдъхновяват." />
      <Sponsorships />
      <ZoomText id="cenorazpis-title" text="Всички цени." sub="На едно място. Без изненади." tone="white" />
      <PriceList />
      <ZoomText id="kontakt-title" text="Да започваме." sub="Персонална оферта до един работен ден." />
      <Contact />
    </main>
  );
}
