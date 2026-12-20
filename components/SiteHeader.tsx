"use client";
import { useEffect, useRef, useState } from "react";
import { WA_URL } from "@/lib/info";
import { LogoMark, WhatsAppIcon } from "./WhatsAppIcon";

const links = [
  { href: "#atencion", label: "Atención" },
  { href: "#consulta", label: "Consulta" },
  { href: "#proceso", label: "Cómo agendar" },
  { href: "#ubicacion", label: "Ubicación y horario" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
        solid ? "bg-alabaster/80 shadow-[0_10px_30px_-22px_rgba(24,35,34,0.6)] backdrop-blur-xl backdrop-saturate-150" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 lg:h-20">
        <a href="#inicio" className="flex min-h-11 items-center gap-2.5 text-teal">
          <LogoMark className="h-9 w-9" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.2rem] font-semibold tracking-tight">PodoKaunis</span>
            <span className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-muted">Podología</span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link rounded-full px-3.5 py-2.5 text-sm font-semibold text-ink/85 transition hover:text-teal">
              {l.label}
            </a>
          ))}
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-teal px-5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-teal-2"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Agendar cita
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Agendar cita por WhatsApp"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-teal text-white"
          >
            <WhatsAppIcon className="h-6 w-6" />
          </a>
          <button
            ref={btn}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-teal/25 bg-white/60 text-teal"
          >
            <span className={`absolute h-0.5 w-5 bg-current transition duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
            <span className={`absolute h-0.5 w-5 bg-current transition duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`absolute h-0.5 w-5 bg-current transition duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
          </button>
        </div>
      </div>

      <div id="menu-movil" hidden={!open} className="border-t border-teal/10 bg-alabaster/95 px-5 pb-6 pt-2 backdrop-blur-xl lg:hidden">
        <nav aria-label="Menú móvil">
          <ul className="divide-y divide-teal/10">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-between py-3 font-display text-xl font-medium text-teal">
                  {l.label}
                  <span aria-hidden="true" className="text-sand-deep">→</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-5 flex min-h-13 items-center justify-center gap-3 rounded-full bg-teal py-3.5 text-lg font-bold text-white"
          >
            <WhatsAppIcon className="h-6 w-6" />
            Agendar por WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
