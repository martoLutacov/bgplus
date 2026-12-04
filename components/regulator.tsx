"use client";

import { regulator } from "@/data/site";
import { Reveal } from "./motion";

/** Блок на регулатора (СЕМ) — веднага след статистиката, видим на всички устройства. */
export function Regulator() {
  return (
    <section id="sem" className="bg-black pb-24 sm:pb-32" aria-label={regulator.name}>
      <div className="container-page">
        <Reveal>
        <div className="flex flex-col items-center gap-6 rounded-[28px] border border-white/[0.08] bg-mist p-6 text-center sm:flex-row sm:items-center sm:gap-8 sm:p-10 sm:text-left">
            <a
              href={regulator.url}
              target="_blank"
              rel="noopener"
              aria-label={`${regulator.name} — официален сайт`}
              className="shrink-0 opacity-90 transition-opacity hover:opacity-100"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/cem-logo.png" alt={`Лого на ${regulator.name}`} className="h-14 w-auto sm:h-16" />
            </a>
            <div className="text-[13px] leading-relaxed text-ink-soft">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-300">Регулаторен орган</p>
              <p className="mt-1 text-[15px] font-medium text-fg">
                {regulator.name} ({regulator.short})
              </p>
              <p className="mt-1">{regulator.address}</p>
              <p className="mt-1 flex flex-wrap justify-center gap-x-4 gap-y-1 sm:justify-start">
                {regulator.phones.map((ph) => (
                  <a key={ph.href} href={ph.href} className="hover:text-fg">
                    Тел.: {ph.display}
                  </a>
                ))}
                <a href={`mailto:${regulator.email}`} className="hover:text-fg">
                  {regulator.email}
                </a>
                <a
                  href={regulator.url}
                  target="_blank"
                  rel="noopener"
                  className="font-medium text-gold-300 underline-offset-4 hover:underline"
                >
                  {regulator.urlDisplay}
                </a>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
