"use client";

import type React from "react";
import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";

const SCROLL_DURATION = 1.2;

type LenisContextValue = {
  scrollTo: (target: string | HTMLElement) => void;
};

const LenisContext = createContext<LenisContextValue | null>(null);

export function useLenis(): LenisContextValue | null {
  return useContext(LenisContext);
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  const scrollTo = useCallback((target: string | HTMLElement) => {
    lenisRef.current?.scrollTo(target, { duration: SCROLL_DURATION });
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: SCROLL_DURATION,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    document.documentElement.classList.add("lenis", "lenis-smooth");

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove("lenis", "lenis-smooth");
    };
  }, []);

  return (
    <LenisContext.Provider value={{ scrollTo }}>
      {children}
    </LenisContext.Provider>
  );
}
