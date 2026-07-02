"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

type ParallaxProps = {
  children: React.ReactNode;
  className?: string;
  /** fraction of scroll distance the child drifts; negative = drifts up */
  speed?: number;
};

export function Parallax({ children, className, speed = 0.12 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [speed * -220, speed * 220],
  );

  return (
    <div ref={ref} className={className} style={{ overflow: "hidden" }}>
      <m.div style={reduce ? undefined : { y }} className="h-full w-full">
        {children}
      </m.div>
    </div>
  );
}
