"use client";

/**
 * Коледна украса: снеговалеж, гирлянд от лампички и празничен поздрав.
 * Включва/изключва се от data/holiday.ts. Целият код и стиловете са тук,
 * така че след празниците файлът може и да се изтрие заедно с трите реда в app/layout.tsx.
 */

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { holiday, isHolidayActive } from "@/data/holiday";
import { easeApple } from "./motion";

/** Проверката е в браузъра, за да важи днешната дата, а не датата на build-а. */
function useHolidayActive() {
  const [active, setActive] = useState(false);
  useEffect(() => setActive(isHolidayActive()), []);
  return active;
}

/* ───────────────────────── Снеговалеж ───────────────────────── */

type Flake = { x: number; y: number; r: number; vy: number; sway: number; phase: number; a: number; gold: boolean };

function makeSprite(color: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 32;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, `rgba(${color},1)`);
  grad.addColorStop(0.35, `rgba(${color},0.85)`);
  grad.addColorStop(1, `rgba(${color},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 32, 32);
  return c;
}

function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const white = makeSprite("255,255,255");
    const gold = makeSprite("230,207,134");
    let w = 0;
    let h = 0;
    let flakes: Flake[] = [];

    const spawn = (anywhere: boolean): Flake => {
      const r = 0.6 + Math.random() ** 2 * 2.4;
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -10,
        r,
        vy: 14 + r * 14 + Math.random() * 10, // px/сек — по-едрите падат по-бързо
        sway: 6 + Math.random() * 18,
        phase: Math.random() * Math.PI * 2,
        a: 0.35 + Math.random() * 0.5,
        gold: Math.random() < 0.22,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(110, Math.max(28, (w * h) / 15000)));
      while (flakes.length < target) flakes.push(spawn(true));
      flakes = flakes.slice(0, target);
    };

    let raf = 0;
    let last = performance.now();
    let t = 0;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy * dt;
        const x = f.x + Math.sin(t * 0.6 + f.phase) * f.sway;
        if (f.y - f.r * 3 > h) {
          flakes[i] = spawn(false);
          continue;
        }
        const s = f.r * 4;
        ctx.globalAlpha = f.a;
        ctx.drawImage(f.gold ? gold : white, x - s / 2, f.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(raf) : start());

    resize();
    start();
    setShown(true);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-40 h-full w-full transition-opacity duration-[2000ms] ${
        shown ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}

/* ───────────────────────── Гирлянд ───────────────────────── */

const SEG = 120; // ширина на една „провиснала“ част от жицата
const SEGMENTS = 30; // 3600px — покрива и най-широките екрани
const BULBS = ["#e6cf86", "#e0483e", "#fff4d6", "#3fae74"];

/** Точка от квадратичната крива на жицата (провисва до y=30 в средата). */
const wireY = (t: number) => (1 - t) ** 2 * 2 + 2 * (1 - t) * t * 30 + t ** 2 * 2;

function Garland() {
  const bulbs: { x: number; y: number; color: string; delay: number }[] = [];
  let n = 0;
  for (let s = 0; s < SEGMENTS; s++) {
    for (const t of [0.22, 0.5, 0.78]) {
      bulbs.push({
        x: s * SEG + t * SEG,
        y: wireY(t),
        color: BULBS[n % BULBS.length],
        delay: ((n * 0.37) % 2.8) + (n % 3) * 0.2,
      });
      n++;
    }
  }
  const wire = Array.from({ length: SEGMENTS }, (_, s) => `M${s * SEG} 2 Q${s * SEG + SEG / 2} 30 ${(s + 1) * SEG} 2`).join(" ");

  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.4, ease: easeApple, delay: 0.9 }}
      className="pointer-events-none absolute inset-x-0 top-16 z-40 h-9 overflow-hidden sm:h-11"
    >
      <svg className="h-full w-full" viewBox={`0 0 ${SEG * SEGMENTS} 48`} preserveAspectRatio="xMidYMin slice">
        <path d={wire} fill="none" stroke="rgba(212,178,106,0.55)" strokeWidth="1.4" />
        {bulbs.map((b, i) => (
          <g key={i} className="bgp-bulb" style={{ animationDelay: `${b.delay}s` }}>
            <circle cx={b.x} cy={b.y + 9} r="10" fill={b.color} opacity="0.28" className="bgp-glow" />
            <rect x={b.x - 2} y={b.y - 1} width="4" height="3.5" rx="1" fill="#8a6a2f" />
            <ellipse cx={b.x} cy={b.y + 8} rx="3.4" ry="5" fill={b.color} />
            <ellipse cx={b.x - 1.1} cy={b.y + 6.2} rx="0.9" ry="1.6" fill="#fff" opacity="0.7" />
          </g>
        ))}
      </svg>
    </motion.div>
  );
}

/* ───────────────────────── Поздрав ───────────────────────── */

function Snowflake({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      {[0, 60, 120].map((r) => (
        <g key={r} transform={`rotate(${r} 24 24)`}>
          <path d="M24 4v40" />
          <path d="M18 9l6 5 6-5M18 39l6-5 6 5" />
        </g>
      ))}
    </svg>
  );
}

export function HolidayGreeting() {
  const active = useHolidayActive();
  if (!active) return null;
  const { eyebrow, title, text } = holiday.greeting;

  return (
    <section aria-labelledby="praznici-title" className="bg-black px-5 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 1.3, ease: easeApple }}
        className="bg-feature relative mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] px-6 py-16 text-center md:px-16 md:py-20"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(212,178,106,0.25),transparent)]"
        />
        <Snowflake className="absolute -left-6 -top-6 size-32 text-gold-400/10" />
        <Snowflake className="absolute -bottom-10 -right-8 size-44 text-gold-400/10" />

        <motion.div
          initial={{ rotate: -90, opacity: 0 }}
          whileInView={{ rotate: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: easeApple, delay: 0.2 }}
          className="relative mx-auto mb-6 w-fit"
        >
          <Snowflake className="size-12 text-gold-300" />
        </motion.div>
        <p className="relative text-[13px] font-semibold uppercase tracking-[0.18em] text-gold-400">{eyebrow}</p>
        <h2
          id="praznici-title"
          className="text-gold-gradient relative mx-auto mt-4 max-w-[18ch] text-balance text-[clamp(2rem,5vw,3.75rem)] font-semibold leading-[1.05] tracking-display"
        >
          {title}
        </h2>
        <p className="relative mx-auto mt-6 max-w-2xl text-pretty text-[17px] leading-relaxed text-ink-soft md:text-[19px]">{text}</p>
      </motion.div>
    </section>
  );
}

/** Снеговалеж и гирлянд за всички страници. При „намалено движение“ остава само неподвижният гирлянд. */
export function HolidayDecor() {
  const active = useHolidayActive();
  const reduce = useReducedMotion();
  if (!active) return null;
  return (
    <>
      <style>{`
        @keyframes bgp-twinkle { 0%,100% { opacity: 1 } 45% { opacity: .45 } 60% { opacity: .9 } }
        @keyframes bgp-glow { 0%,100% { opacity: .32 } 45% { opacity: .08 } }
        .bgp-bulb { animation: bgp-twinkle 3.2s ease-in-out infinite; }
        .bgp-bulb .bgp-glow { animation: bgp-glow 3.2s ease-in-out infinite; animation-delay: inherit; }
        @media (prefers-reduced-motion: reduce) { .bgp-bulb, .bgp-bulb .bgp-glow { animation: none; } }
      `}</style>
      <Garland />
      {!reduce && <Snowfall />}
    </>
  );
}
