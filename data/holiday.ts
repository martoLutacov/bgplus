/**
 * Коледна украса на сайта (снеговалеж, гирлянд и празничен поздрав).
 *
 * Как се изключва след празниците:
 *  - сложете `enabled: false` — и украсата изчезва от всички страници;
 *  - или просто оставете датите: след `until` тя се скрива сама.
 *
 * Всичко останало е в components/holiday.tsx и не засяга останалия сайт.
 */
export const holiday = {
  enabled: true,
  /** Първи ден с украса (включително) */
  from: "2026-12-01",
  /** Последен ден с украса (включително) — след Йордановден */
  until: "2027-01-07",
  greeting: {
    eyebrow: "Весели празници",
    title: "Весела Коледа и честита Нова 2027 година!",
    text: "Екипът на Национална телевизия БГ+ Ви благодари за доверието и Ви пожелава здраве, топлина и много успешни кампании през новата година.",
  },
};

/** Активна ли е украсата днес (по местното време на посетителя). */
export function isHolidayActive(now = new Date()) {
  if (!holiday.enabled) return false;
  const pad = (n: number) => String(n).padStart(2, "0");
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  return today >= holiday.from && today <= holiday.until;
}
