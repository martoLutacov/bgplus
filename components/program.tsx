"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { programDays, programWeek, type ProgramItem } from "@/data/program";
import { easeApple, Reveal } from "./motion";
import { buttonClass, Eyebrow, Icon } from "./ui";

const shortDay: Record<string, string> = {
  Понеделник: "Пн",
  Вторник: "Вт",
  Сряда: "Ср",
  Четвъртък: "Чт",
  Петък: "Пт",
  Събота: "Сб",
  Неделя: "Нд",
};

const noteStyle: Record<string, string> = {
  "на живо": "bg-red-500/15 text-red-300 ring-red-400/30",
  премиера: "bg-gold-400/15 text-gold-300 ring-gold-400/30",
  повторение: "bg-white/[0.06] text-white/55 ring-white/10",
};

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

/**
 * Минути от началото на ефирния ден. Часовете след полунощ (01:00, 03:00…)
 * са продължение на същия ден, затова им добавяме 24 ч.
 */
function broadcastMinutes(items: ProgramItem[]) {
  let offset = 0;
  let prev = -1;
  return items.map((it) => {
    const m = toMin(it.time);
    if (m < prev) offset += 24 * 60;
    prev = m;
    return m + offset;
  });
}

/** Текущата дата и минута в София (yyyy-mm-dd, минути от 00:00). */
function sofiaNow() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Sofia",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "00";
  return { date: `${get("year")}-${get("month")}-${get("day")}`, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

function shiftDate(date: string, days: number) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** Кое предаване е в ефир сега: { ден, индекс } или null. */
function findOnAir() {
  const now = sofiaNow();
  // Преди 07:00 може още да тече нощната програма на предишния ден.
  for (const [dayShift, extra] of [
    [0, 0],
    [-1, 24 * 60],
  ] as const) {
    const date = shiftDate(now.date, dayShift);
    const di = programDays.findIndex((d) => d.date === date);
    if (di < 0) continue;
    const mins = broadcastMinutes(programDays[di].items);
    const t = now.minutes + extra;
    if (t < mins[0]) continue;
    let idx = -1;
    for (let i = 0; i < mins.length; i++) if (mins[i] <= t) idx = i;
    const next = di + 1 < programDays.length ? broadcastMinutes(programDays[di + 1].items)[0] + 24 * 60 : 31 * 60;
    if (idx >= 0 && t < next) return { day: di, index: idx };
  }
  return null;
}

const formatDate = (iso: string) => `${iso.slice(8, 10)}.${iso.slice(5, 7)}`;

export function Program() {
  const [day, setDay] = useState(0);
  const [onAir, setOnAir] = useState<{ day: number; index: number } | null>(null);

  useEffect(() => {
    const a = findOnAir();
    setOnAir(a);
    if (a) setDay(a.day);
    const id = setInterval(() => setOnAir(findOnAir()), 60_000);
    return () => clearInterval(id);
  }, []);

  const current = programDays[day];
  const liveIndex = onAir?.day === day ? onAir.index : -1;
  const mins = useMemo(() => broadcastMinutes(current.items), [current]);

  return (
    <section id="programa" className="bg-black py-24 sm:py-32" aria-labelledby="programa-title">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <Eyebrow>Седмична програма · {programWeek.label}</Eyebrow>
            <p className="mt-4 text-pretty text-[18px] leading-relaxed text-ink-soft">
              Предаванията, до които може да стои Вашата реклама. Рекламните блокове са в началото и в края на всяко
              предаване.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap gap-2 text-[12.5px]">
            {Object.entries(noteStyle).map(([label, cls]) => (
              <span key={label} className={`rounded-full px-3 py-1 font-medium ring-1 ring-inset ${cls}`}>
                {label}
              </span>
            ))}
          </Reveal>
        </div>

        {/* Дни */}
        <Reveal delay={0.05} className="mt-12">
          <div
            role="tablist"
            aria-label="Ден от седмицата"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {programDays.map((d, i) => {
              const selected = i === day;
              return (
                <button
                  key={d.date}
                  type="button"
                  role="tab"
                  id={`programa-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="programa-panel"
                  onClick={() => setDay(i)}
                  className={`relative flex min-w-[72px] shrink-0 flex-col items-center rounded-2xl px-4 py-3 transition-colors duration-300 sm:min-w-[96px] sm:flex-1 ${
                    selected ? "text-ink" : "bg-card text-white/75 ring-1 ring-white/[0.06] hover:text-white hover:ring-white/15"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="programa-day"
                      className="bg-gold-gradient absolute inset-0 rounded-2xl"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative text-[15px] font-semibold">
                    <span className="sm:hidden">{shortDay[d.day] ?? d.day}</span>
                    <span className="hidden sm:inline">{d.day}</span>
                  </span>
                  <span className={`relative mt-0.5 text-[12.5px] tabular-nums ${selected ? "text-ink/70" : "text-white/45"}`}>
                    {formatDate(d.date)}
                  </span>
                  {onAir?.day === i && !selected && (
                    <span className="absolute right-2 top-2 size-1.5 rounded-full bg-red-400" aria-hidden />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Програма за деня */}
        <div
          id="programa-panel"
          role="tabpanel"
          aria-labelledby={`programa-tab-${day}`}
          className="mt-6 rounded-[28px] bg-card p-3 ring-1 ring-white/[0.06] sm:p-5"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.ol
              key={current.date}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: easeApple }}
              className="gap-x-8 md:columns-2"
            >
              {current.items.map((it, i) => {
                const filler = it.title === "Телепазар";
                const live = i === liveIndex;
                const afterMidnight = mins[i] >= 24 * 60;
                return (
                  <li
                    key={`${it.time}-${i}`}
                    className={`flex break-inside-avoid items-start gap-4 border-b border-white/[0.06] px-3 py-3.5 sm:px-4 ${
                      live ? "rounded-2xl border-transparent bg-white/[0.06]" : ""
                    }`}
                  >
                    <time
                      className={`w-[52px] shrink-0 pt-px text-[15px] font-semibold tabular-nums ${
                        live ? "text-gold-300" : filler ? "text-white/35" : "text-white/80"
                      }`}
                      title={afterMidnight ? "След полунощ" : undefined}
                    >
                      {it.time}
                    </time>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-pretty text-[15.5px] leading-snug ${
                          filler ? "text-white/40" : "font-medium text-fg"
                        }`}
                      >
                        {it.title}
                      </p>
                      {(it.episode || it.note || live) && (
                        <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[12px]">
                          {live && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500 px-2 py-0.5 font-semibold text-white">
                              <span className="size-1.5 animate-pulse rounded-full bg-white" />В ефир сега
                            </span>
                          )}
                          {it.episode && (
                            <span className="text-white/45">
                              {/^\d+$/.test(it.episode) ? `Еп. ${it.episode}` : it.episode}
                            </span>
                          )}
                          {it.note && (
                            <span
                              className={`rounded-full px-2 py-0.5 font-medium ring-1 ring-inset ${
                                noteStyle[it.note] ?? "bg-white/[0.06] text-white/55 ring-white/10"
                              }`}
                            >
                              {it.note}
                            </span>
                          )}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </motion.ol>
          </AnimatePresence>
        </div>

        <Reveal className="mt-10 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center">
          <p className="text-[15px] text-ink-soft">Искате клипът Ви да е до конкретно предаване?</p>
          <a href="#kontakt" className={buttonClass("dark", "!py-2.5")}>
            Поискайте оферта
            <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
