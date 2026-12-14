"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { formatPrice } from "@/data/pricing";
import { programWeek } from "@/data/program";
import { rise3d, Stagger } from "./motion";
import { Icon } from "./ui";

/** Две големи карти на началната страница към страниците „Цени“ и „Програма“. */
export function Teasers({ minPackage }: { minPackage: number }) {
  const cards = [
    {
      href: "/ceni",
      eyebrow: "Цени",
      title: "Пакети, калкулатор и ценоразпис.",
      body: `Рекламни пакети от ${formatPrice(minPackage)} на месец, калкулатор за кампания, спонсорство на предавания и всички цени на едно място.`,
      cta: "Към цените",
      featured: true,
    },
    {
      href: "/programa",
      eyebrow: "Програма",
      title: "Какво има в ефира тази седмица.",
      body: `Пълната седмична програма на БГ+, ${programWeek.label}, ден по ден.`,
      cta: "Към програмата",
    },
  ];
  return (
    <section className="bg-black pb-24 sm:pb-32" aria-label="Цени и програма">
      <div className="container-page">
        <Stagger className="grid gap-4 lg:grid-cols-2" step={0.1}>
          {cards.map((c) => (
            <motion.div key={c.href} variants={rise3d}>
              <Link
                href={c.href}
                className={`group relative flex h-full min-h-[18rem] flex-col justify-between overflow-hidden rounded-[32px] p-8 ring-1 transition-[box-shadow,transform] duration-500 hover:-translate-y-1 sm:p-10 ${
                  c.featured ? "bg-feature ring-white/10" : "bg-card ring-white/[0.06] hover:ring-gold-400/30"
                }`}
              >
                {c.featured && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgba(212,178,106,0.3),transparent)]"
                  />
                )}
                <div className="relative">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-gold-400">{c.eyebrow}</p>
                  <h3 className="mt-3 max-w-md text-balance text-[clamp(1.8rem,3vw,2.5rem)] font-semibold leading-[1.08] tracking-headline">
                    {c.title}
                  </h3>
                  <p className="mt-4 max-w-md text-pretty text-[16px] leading-relaxed text-white/65">{c.body}</p>
                </div>
                <span className="relative mt-8 inline-flex items-center gap-2 text-[15px] font-medium text-gold-300">
                  {c.cta}
                  <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
