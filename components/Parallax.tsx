"use client";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Contenedor con recorte; el contenido se desplaza suavemente al hacer scroll (profundidad sutil). */
export function Parallax({ children, className = "", range = 6 }: { children: ReactNode; className?: string; range?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${range}%`, `${range}%`]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <m.div style={reduce ? undefined : { y }} className="absolute inset-x-0 -inset-y-[9%]">
        {children}
      </m.div>
    </div>
  );
}
