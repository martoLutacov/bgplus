"use client";

import { motion } from "framer-motion";
import { easeApple } from "./motion";

/** Заглавна част на вътрешна страница („Цени“, „Програма“): голямо h1 с плавно появяване. */
export function PageHeader({
  eyebrow,
  title,
  sub,
  links,
}: {
  eyebrow: string;
  title: string;
  sub: string;
  links?: { href: string; label: string }[];
}) {
  return (
    <header className="relative flex min-h-[72svh] items-center overflow-hidden bg-black pb-20 pt-36">
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: easeApple }}
        className="pointer-events-none absolute left-1/2 top-1/2 size-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(212,178,106,0.22),transparent)]"
      />
      <div className="container-page relative text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: easeApple, delay: 0.15 }}
          className="text-[13px] font-semibold uppercase tracking-[0.18em] text-gold-400"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: easeApple, delay: 0.25 }}
          className="text-gold-gradient mx-auto mt-5 max-w-[14ch] text-balance text-[clamp(2.6rem,7.5vw,6.5rem)] font-semibold leading-[1.02] tracking-display"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: easeApple, delay: 0.5 }}
          className="mx-auto mt-7 max-w-2xl text-pretty text-[clamp(1.05rem,1.8vw,1.3rem)] leading-relaxed text-white/70"
        >
          {sub}
        </motion.p>
        {links && (
          <motion.ul
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: easeApple, delay: 0.7 }}
            className="mt-10 flex flex-wrap justify-center gap-2"
          >
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="block rounded-full bg-white/[0.07] px-5 py-2.5 text-[14.5px] font-medium text-white/85 ring-1 ring-inset ring-white/10 transition-colors duration-300 hover:bg-white/[0.12] hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </div>
    </header>
  );
}
