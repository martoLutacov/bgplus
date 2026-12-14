import { programDays } from "@/data/program";

const short = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"];

function dayList(idx: number[]) {
  const s = [...new Set(idx)].sort((a, b) => a - b);
  const runs: number[][] = [];
  for (const i of s) {
    const last = runs.at(-1);
    if (last && last.at(-1) === i - 1) last.push(i);
    else runs.push([i]);
  }
  return runs
    .map((r) => (r.length >= 3 ? `${short[r[0]]}–${short[r.at(-1)!]}` : r.map((i) => short[i]).join(", ")))
    .join(", ");
}

/**
 * Кога се излъчва предаването според седмичната програма: основните часове
 * (без повторенията и нощния ефир), напр. „Пн–Пт · 10:00“.
 */
export function showSchedule(title: string) {
  const slots = new Map<string, number[]>();
  let live = false;
  let premiere = false;
  let any = false;
  programDays.forEach((d, di) => {
    let prev = -1;
    let night = false;
    for (const it of d.items) {
      const [h, m] = it.time.split(":").map(Number);
      const min = h * 60 + m;
      if (min < prev) night = true;
      prev = min;
      if (it.title !== title) continue;
      any = true;
      if (it.note === "на живо") live = true;
      if (it.note === "премиера") premiere = true;
      if (night || it.note === "повторение") continue;
      slots.set(it.time, [...(slots.get(it.time) ?? []), di]);
    }
  });
  if (!any) return null;
  const main = [...slots.entries()]
    .sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))
    .slice(0, 2)
    .map(([time, days]) => `${dayList(days)} · ${time}`);
  return { slots: main, live, premiere };
}
