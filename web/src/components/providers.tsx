"use client";

import { LazyMotion, domAnimation } from "motion/react";
import Lenis from "lenis";
import { useEffect } from "react";

function useLenis() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.11, autoRaf: true });
    return () => lenis.destroy();
  }, []);
}

export function Providers({ children }: { children: React.ReactNode }) {
  useLenis();
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
