"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { shows } from "@/data/shows";
import { showSchedule } from "@/lib/schedule";
import { Reveal, rise3d, Stagger } from "./motion";
import { buttonClass, Icon } from "./ui";

/** Информационна секция на началната страница: какви предавания има БГ+. */
export function Shows() {
  return (
    <section id="predavaniya" className="bg-surface py-24 sm:py-32" aria-labelledby="predavaniya-title">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-pretty text-[18px] leading-relaxed text-ink-soft">
            Публицистика, бизнес, разговори, фолклор и култура. Предавания на живо и премиери всяка седмица.
          </p>
        </Reveal>

        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6" step={0.05}>
          {shows.map((s) => {
            const sch = showSchedule(s.title);
            const big = s.featured;
            return (
              <motion.article
                key={s.title}
                variants={rise3d}
                className={`relative flex flex-col overflow-hidden rounded-[28px] p-7 ring-1 transition-colors duration-500 sm:p-8 ${
                  big
                    ? "bg-feature text-white ring-white/10 sm:col-span-2 lg:col-span-3 lg:min-h-[19rem]"
                    : "bg-card ring-white/[0.06] hover:ring-gold-400/30 lg:col-span-2"
                }`}
              >
                {big && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-[radial-gradient(closest-side,rgba(212,178,106,0.28),transparent)]"
                  />
                )}
                <div className="relative flex items-center justify-between gap-3">
                  <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-gold-400">{s.category}</p>
                  {sch?.live && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-2.5 py-0.5 text-[12px] font-medium text-red-300 ring-1 ring-inset ring-red-400/30">
                      <span className="size-1.5 rounded-full bg-red-400" />
                      На живо
                    </span>
                  )}
                </div>
                <h3
                  className={`relative mt-3 text-balance font-semibold tracking-headline ${
                    big ? "text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.08]" : "text-[22px] leading-tight"
                  }`}
                >
                  {s.name ?? s.title}
                </h3>
                {s.host && <p className={`relative mt-1.5 text-[14.5px] ${big ? "text-white/70" : "text-white/60"}`}>с {s.host}</p>}
                <p
                  className={`relative mt-4 flex-1 text-pretty leading-relaxed ${
                    big ? "max-w-lg text-[16.5px] text-white/70" : "text-[15px] text-ink-soft"
                  }`}
                >
                  {s.description}
                </p>
                {sch && sch.slots.length > 0 && (
                  <ul className="relative mt-6 flex flex-wrap gap-2">
                    {sch.slots.map((slot) => (
                      <li
                        key={slot}
                        className={`rounded-full px-3 py-1 text-[12.5px] font-medium tabular-nums ${
                          big ? "bg-white/10 text-white/85" : "bg-white/[0.06] text-white/70"
                        }`}
                      >
                        {slot}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.article>
            );
          })}
        </Stagger>

        <Reveal className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/programa" className={buttonClass("light", "!px-7 !py-3.5")}>
            Вижте програмата за седмицата
            <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
          <Link href="/ceni" className={buttonClass("outline-light", "!px-7 !py-3.5")}>
            Реклама в предаванията
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
