"use client";
import { m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  className,
  y = 28,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
  as?: "div" | "li";
}) {
  const reduce = useReducedMotion();
  const props = {
    className,
    initial: reduce ? false : { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: 0.75, delay, ease },
  } as const;
  return as === "li" ? <m.li {...props}>{children}</m.li> : <m.div {...props}>{children}</m.div>;
}

/** Revela una imagen con una máscara (clip-path) que se abre. */
export function MaskReveal({
  children,
  delay = 0,
  className,
  from = "bottom",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  from?: "bottom" | "left" | "right";
}) {
  const reduce = useReducedMotion();
  const start =
    from === "left" ? "inset(0 100% 0 0 round 1.5rem)" : from === "right" ? "inset(0 0 0 100% round 1.5rem)" : "inset(100% 0 0 0 round 1.5rem)";
  return (
    <m.div
      className={className}
      initial={reduce ? false : { clipPath: start }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 1.5rem)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.05, delay, ease }}
    >
      {children}
    </m.div>
  );
}
