"use client";

import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { InquiryProvider } from "./inquiry-context";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Плавен скрол с инерция (като на apple.com). Изключен при намалено движение. */
function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: true,
      autoRaf: true,
    });
    window.__lenis = lenis;
    return () => {
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);
}

/**
 * При смяна на страницата: към котвата от адреса (напр. /ceni#kalkulator)
 * или най-горе. Lenis пази собствена позиция, затова го уведомяваме изрично.
 */
function useRouteScroll() {
  const pathname = usePathname();
  useEffect(() => {
    const lenis = window.__lenis;
    const id = decodeURIComponent(window.location.hash.slice(1));
    const go = () => {
      lenis?.resize();
      const el = id ? document.getElementById(id) : null;
      if (el) {
        if (lenis) lenis.scrollTo(el, { immediate: true, force: true });
        else el.scrollIntoView();
      } else if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    };
    const raf = requestAnimationFrame(go);
    return () => cancelAnimationFrame(raf);
  }, [pathname]);
}

export function Providers({ children }: { children: ReactNode }) {
  useSmoothScroll();
  useRouteScroll();
  // reducedMotion="user": при prefers-reduced-motion Framer Motion пропуска
  // трансформациите и оставя само плавна смяна на прозрачност.
  return (
    <MotionConfig reducedMotion="user">
      <InquiryProvider>{children}</InquiryProvider>
    </MotionConfig>
  );
}
