import { Contact } from "@/components/contact";
import { Formats } from "@/components/formats";
import { Hero } from "@/components/hero";
import { Presentation } from "@/components/presentation";
import { Shows } from "@/components/shows";
import { Teasers } from "@/components/teasers";
import { Regulator } from "@/components/regulator";
import { Bento, Statement, Stats } from "@/components/stats-bento";
import { Faq, Steps } from "@/components/steps-faq";
import { ZoomText } from "@/components/zoom-text";
import { adPackages } from "@/data/pricing";
import { contact, faq, siteUrl } from "@/data/site";

const minPackage = Math.min(...adPackages.map((p) => p.price));

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Национална телевизия БГ+",
    alternateName: "TV BG+",
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      name: contact.name,
      telephone: contact.phoneIntl,
      areaServed: "BG",
      availableLanguage: ["bg"],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function Page() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <ZoomText id="stats-title" text="В цяла България." sub="95% национално разпространение и ≈800 000 зрители месечно." />
      <Stats />
      <Regulator />
      <ZoomText id="predimstva-title" text="Защо БГ+?" sub="Повече от рекламно време. Медиен партньор за Вашия растеж." tone="white" />
      <Bento />
      <ZoomText id="predavaniya-title" text="Нашите предавания." sub="Съдържание, което България гледа всеки ден." />
      <Shows />
      <ZoomText id="formati-title" text="Рекламни формати." sub="Изберете начина, по който да разкажете своята история." tone="white" />
      <Formats />
      <Statement />
      <ZoomText id="prezentaciya-title" text="Студиа. Водещи. Доверие." sub="Предавания, които изграждат авторитет." tone="white" />
      <Presentation />
      <Teasers minPackage={minPackage} />
      <ZoomText id="steps-title" text="Три стъпки." sub="До Вашата кампания в ефир." />
      <Steps />
      <ZoomText id="chzv-title" text="Въпроси?" sub="Ето най-честите." tone="white" />
      <Faq />
      <ZoomText id="kontakt-title" text="Да започваме." sub="Персонална оферта до един работен ден." />
      <Contact />
    </main>
  );
}
