import type { Metadata } from "next";
import { Contact } from "@/components/contact";
import { PageHeader } from "@/components/page-header";
import { Program } from "@/components/program";
import { ZoomText } from "@/components/zoom-text";
import { programWeek } from "@/data/program";

export const metadata: Metadata = {
  title: "Програма",
  description: `Седмичната програма на Национална телевизия БГ+, ${programWeek.label}.`,
  alternates: { canonical: "/programa" },
};

export default function ProgramaPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow={`Програма · ${programWeek.label}`}
        title="Програмата на БГ+."
        sub="Предаванията на седмицата ден по ден: на живо, премиери и повторения. Рекламните блокове са в началото и в края на всяко предаване."
      />
      <Program />
      <ZoomText id="kontakt-title" text="Да започваме." sub="Искате реклама до конкретно предаване? Пишете ни." tone="white" />
      <Contact />
    </main>
  );
}
