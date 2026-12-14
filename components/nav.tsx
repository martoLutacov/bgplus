"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ComponentProps } from "react";
import { contact, nav, type NavItem } from "@/data/site";
import { buttonClass, Icon } from "./ui";
import { easeApple } from "./motion";

const split = (href: string) => {
  const [path, hash = ""] = href.split("#");
  return { path: path || "/", hash };
};

/**
 * Линк от менюто: в рамките на същата страница става обикновен „#котва“
 * (плавен скрол през Lenis), към друга страница — Next.js <Link>.
 */
function NavLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  const pathname = usePathname();
  const { path, hash } = split(href);
  if (path === pathname && hash) return <a href={`#${hash}`} {...props} />;
  return <Link href={href} {...props} />;
}

/** Активен ли е линкът: страница без котва = текущата страница; с котва = видимата секция. */
function useIsActive(activeId: string | null) {
  const pathname = usePathname();
  return (href: string) => {
    const { path, hash } = split(href);
    if (path !== pathname) return false;
    return hash ? hash === activeId : true;
  };
}

export function Nav() {
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const [onDark, setOnDark] = useState(true);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    setOnDark(y < window.innerHeight - 64);
    if (y < window.innerHeight * 0.5) setActive(null);
  });

  useEffect(() => {
    setOnDark(window.scrollY < window.innerHeight - 64);
    setActive(null);
    setOpen(false);
    const ids = [
      ...new Set(
        nav
          .flatMap((n) => [n.href, ...(n.children ?? []).map((c) => c.href)])
          .map(split)
          .filter((l) => l.path === pathname && l.hash)
          .map((l) => l.hash),
      ),
    ];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const dark = onDark && !open;
  const isActive = useIsActive(active);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: easeApple, delay: 0.2 }}
        className={`border-b backdrop-blur-xl backdrop-saturate-150 transition-colors duration-500 ${
          dark ? "border-transparent bg-black/10" : "border-white/[0.08] bg-black/70"
        }`}
      >
        <nav className="container-page flex h-16 items-center justify-between gap-6" aria-label="Основна навигация">
          <Link href="/" className="relative flex h-9 w-[60px] shrink-0 items-center" aria-label="ТВ БГ+ — начало">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-light.png"
              alt="TV BG+"
              className="absolute h-9 w-auto"
            />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((item) =>
              item.children ? (
                <NavDropdown key={item.label} item={item} isActive={isActive} />
              ) : (
                <li key={item.href} className="relative">
                  <NavLink
                    href={item.href}
                    aria-current={isActive(item.href) && !split(item.href).hash ? "page" : undefined}
                    className={`relative z-10 block rounded-full px-4 py-2 text-[13.5px] font-medium text-white/70 transition-colors duration-300 hover:text-white ${
                      isActive(item.href) ? "!text-white" : ""
                    }`}
                  >
                    {item.label}
                  </NavLink>
                  {isActive(item.href) && <ActivePill />}
                </li>
              ),
            )}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={contact.phoneHref}
              aria-label={`Обадете се: ${contact.phoneDisplay}`}
              className={`grid size-10 place-items-center rounded-full transition-colors duration-300 ${
                "text-white hover:bg-white/15"
              }`}
            >
              <Icon name="phone" className="size-[18px]" />
            </a>
            <a href="#kontakt" className={buttonClass("primary", "hidden !px-5 !py-2 !text-[13.5px] sm:inline-flex")}>
              Поискайте оферта
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Затвори менюто" : "Отвори менюто"}
              className={`grid size-10 place-items-center rounded-full lg:hidden ${
                "text-white hover:bg-white/15"
              }`}
            >
              <span className="relative block h-3 w-[18px]">
                <span
                  className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-300 ${
                    open ? "top-1/2 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-300 ${
                    open ? "top-1/2 -rotate-45" : "bottom-0"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto overscroll-contain bg-black/95 backdrop-blur-xl lg:hidden"
            data-lenis-prevent
          >
            <motion.ul
              className="container-page flex flex-col pt-4 pb-10"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
            >
              {nav.map((item) => (
                <motion.li key={item.label} variants={mobileItem} className="border-b border-white/[0.06]">
                  {item.children ? (
                    <div className="py-4">
                      <NavLink
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={`block text-[26px] font-semibold tracking-headline ${pathname === item.href ? "text-gold-300" : "text-fg"}`}
                      >
                        {item.label}
                      </NavLink>
                      <ul className="mt-2 grid grid-cols-2 gap-2">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <NavLink
                              href={c.href}
                              onClick={() => setOpen(false)}
                              className="block rounded-2xl bg-white/[0.06] px-4 py-3 text-[16px] font-medium text-white/85 active:bg-white/10"
                            >
                              {c.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <NavLink
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`block py-4 text-[26px] font-semibold tracking-headline ${
                        !split(item.href).hash && pathname === item.href ? "text-gold-300" : "text-fg"
                      }`}
                    >
                      {item.label}
                    </NavLink>
                  )}
                </motion.li>
              ))}
              <motion.li variants={mobileItem} className="pt-6">
                <a href="#kontakt" onClick={() => setOpen(false)} className={buttonClass("primary", "w-full !py-3.5")}>
                  Поискайте оферта
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

const mobileItem = {
  hidden: { opacity: 0, y: -8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: easeApple } },
};

function ActivePill() {
  return (
    <motion.span
      layoutId="nav-pill"
      className="absolute inset-0 rounded-full bg-white/[0.12]"
      transition={{ type: "spring", stiffness: 380, damping: 34 }}
    />
  );
}

/** Падащо меню (напр. „Цени“): отваря се при посочване, клик или фокус от клавиатурата. */
function NavDropdown({ item, isActive: isLinkActive }: { item: NavItem; isActive: (href: string) => boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const children = item.children ?? [];
  const isActive = pathname === split(item.href).path;
  const menuId = `nav-menu-${split(item.href).path.replace(/\W/g, "") || "home"}`;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const show = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <li
      ref={ref}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && show()}
      onPointerLeave={(e) => e.pointerType === "mouse" && hide()}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
        className={`relative z-10 flex items-center gap-1 rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors duration-300 hover:text-white ${
          isActive || open ? "text-white" : "text-white/70"
        }`}
      >
        {item.label}
        <Icon name="chevron" className={`size-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      {isActive && <ActivePill />}

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.25, ease: easeApple }}
            className="absolute left-1/2 top-full w-[320px] -translate-x-1/2 pt-3"
          >
            <ul className="origin-top rounded-[22px] border border-white/[0.08] bg-[#111114] p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
              {children.map((c) => {
                const here = isLinkActive(c.href);
                return (
                  <li key={c.href}>
                    <NavLink
                      href={c.href}
                      onClick={() => setOpen(false)}
                      className={`group flex items-center justify-between gap-3 rounded-2xl px-4 py-3 transition-colors duration-200 hover:bg-white/[0.07] ${
                        here ? "bg-white/[0.07]" : ""
                      }`}
                    >
                      <span>
                        <span className={`block text-[14.5px] font-medium ${here ? "text-gold-300" : "text-white"}`}>{c.label}</span>
                        {c.hint && <span className="mt-0.5 block text-[12.5px] text-white/50">{c.hint}</span>}
                      </span>
                      <Icon
                        name="arrow"
                        className="size-4 shrink-0 text-white/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-gold-300"
                      />
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
