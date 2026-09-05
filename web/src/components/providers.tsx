"use client";

import { LazyMotion, domAnimation } from "motion/react";

// Native scrolling on purpose. A smooth-scroll library (Lenis, 2026-07)
// fought programmatic scrolls — skip links, anchors, scroll restoration —
// and scrolling is the one action a guest performs hundreds of times, so it
// gets no animation. Scroll-linked effects (hero settle, altitude rail) read
// native scrollY through Motion and work unchanged.
export function Providers({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
