"use client";

import { m, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** rise distance in px */
  y?: number;
  /** clip-unveil for imagery instead of fade-rise */
  clip?: boolean;
};

// Progressive reveal: server-rendered VISIBLE (no-JS and crawlers see
// everything). After hydration, elements still below the fold are hidden in a
// single 0-duration step, then animate in when scrolled into view. Elements
// already on screen at mount never flicker.
export function Reveal({
  children,
  className,
  delay = 0,
  y = 32,
  clip = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px -8% 0px" });
  const [armed, setArmed] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Arm only on the user's first real scroll: headless renderers, crawlers
    // and print never scroll, so for them nothing is ever hidden. Content on
    // screen at that moment never flickers.
    const arm = () => {
      const r = el.getBoundingClientRect();
      const onScreen = r.top < window.innerHeight && r.bottom > 0;
      if (!onScreen) setArmed(true);
    };
    window.addEventListener("scroll", arm, { once: true, passive: true });
    return () => window.removeEventListener("scroll", arm);
  }, []);

  const hidden = armed && !inView;

  const hiddenState = clip
    ? { opacity: 1, y: 0, clipPath: "inset(100% 0% 0% 0%)", scale: 1.1 }
    : { opacity: 0, y, clipPath: "inset(0% 0% 0% 0%)", scale: 1 };
  const shownState = {
    opacity: 1,
    y: 0,
    clipPath: "inset(0% 0% 0% 0%)",
    scale: 1,
  };

  return (
    <m.div
      ref={ref}
      className={className}
      initial={false}
      animate={hidden ? hiddenState : shownState}
      transition={
        hidden
          ? { duration: 0 }
          : {
              duration: reduce ? 0.2 : clip ? 1.1 : 0.85,
              ease: EASE,
              delay: reduce ? 0 : delay,
            }
      }
    >
      {children}
    </m.div>
  );
}
