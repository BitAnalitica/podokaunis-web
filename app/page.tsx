import Image from "next/image";
import Link from "next/link";
import { BIZ, CARE, FAQ, STEPS, WA_URL, waLink } from "@/lib/info";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { Reveal, MaskReveal } from "@/components/Reveal";
import { Parallax } from "@/components/Parallax";
import { ArrowIcon, CareIcon, ClockIcon, PhoneIcon, PinIcon, PlusIcon, WhatsAppIcon } from "@/components/WhatsAppIcon";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const RIBBON = ["Podología", "Bienestar de tus pies", "Consulta personalizada", "San Miguel · Lima", "Todos los días de 8 a. m. a 8 p. m."];

const DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

export default function Home() {
  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <SiteHeader />
      <main id="contenido">
        {/* HERO */}
        <section id="inicio" aria-labelledby="hero-title" className="hero-bg relative overflow-hidden pb-14 pt-24 sm:pt-28 lg:pb-24 lg:pt-36">
          <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-14">
            <div>
              <p className="rise inline-flex items-center gap-2 rounded-full border border-teal/15 bg-white/75 px-3.5 py-1.5 text-[0.8rem] font-bold text-teal backdrop-blur">
                <PinIcon className="h-4 w-4 text-sand-deep" />
                Podología · San Miguel, Lima
              </p>
              <h1 id="hero-title" className="mt-5 font-display text-[2.7rem] font-medium leading-[1.02] tracking-[-0.02em] text-teal min-[400px]:text-[3rem] sm:text-6xl lg:text-[4.7rem]">
                <span className="line"><span>Cada paso</span></span>
                <span className="line"><span style={{ animationDelay: "90ms" }}>merece</span></span>
                <span className="line">
                  <span style={{ animationDelay: "180ms" }} className="relative italic">
                    cuidado
                    <svg aria-hidden="true" viewBox="0 0 300 20" preserveAspectRatio="none" className="draw absolute -bottom-1 left-0 h-3 w-full text-sand">
                      <path d="M4 14C70 4 180 2 296 10" pathLength={1} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                    </svg>
                  </span>
                </span>
              </h1>
              <p className="rise mt-6 max-w-xl text-[1.02rem] leading-relaxed text-muted sm:text-lg" style={{ animationDelay: "200ms" }}>
                En PodoKaunis cuidamos la salud y el bienestar de tus pies con una atención podológica cercana y personalizada, en San Miguel.
              </p>
              <div className="rise mt-7 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "280ms" }}>
                <a href={WA_URL} {...ext} className="group inline-flex min-h-14 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-teal px-7 text-base font-bold text-white shadow-[0_18px_40px_-16px_rgba(23,89,82,0.75)] transition hover:-translate-y-0.5 hover:bg-teal-2">
                  <WhatsAppIcon className="h-6 w-6" />
                  Agenda tu cita por WhatsApp
                </a>
                <a href="#atencion" className="group inline-flex min-h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-teal/25 bg-white/70 px-7 text-base font-bold text-teal backdrop-blur transition hover:border-teal hover:bg-white">
                  Conoce la atención
                  <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
              </div>

              <ul className="rise mt-8 grid grid-cols-2 gap-2.5 text-[0.8rem] font-semibold text-pine/85 sm:gap-3 sm:text-sm lg:max-w-xl" style={{ animationDelay: "360ms" }}>
                <li className="flex items-center gap-3 rounded-2xl bg-white/80 px-3 py-3 ring-1 ring-teal/10 backdrop-blur sm:px-4">
                  <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-seafoam text-teal min-[400px]:flex"><ClockIcon /></span>
                  <span>Todos los días<br /><span className="font-medium text-muted">8:00 a. m. – 8:00 p. m.</span></span>
                </li>
                <li className="flex items-center gap-3 rounded-2xl bg-white/80 px-3 py-3 ring-1 ring-teal/10 backdrop-blur sm:px-4">
                  <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-seafoam text-teal min-[400px]:flex"><WhatsAppIcon className="h-5 w-5" /></span>
                  <span>Citas por WhatsApp<br /><span className="font-medium text-muted">{BIZ.phoneDisplay}</span></span>
                </li>
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-[25rem] px-3 pb-8 pt-4 lg:max-w-[28rem]">
              <div aria-hidden="true" className="breathe pebble absolute inset-x-0 bottom-0 top-0 bg-seafoam" />
              <div aria-hidden="true" className="absolute -right-2 top-2 h-28 w-28 rounded-full border border-sand/70 sm:h-36 sm:w-36" />
              <div aria-hidden="true" className="absolute -left-1 bottom-2 h-20 w-20 rounded-full bg-sand-soft/80 sm:h-28 sm:w-28" />
              <div className="arch relative mx-auto aspect-[4/5] w-[86%] overflow-hidden bg-seafoam-2 shadow-[0_40px_80px_-40px_rgba(19,38,36,0.55)] ring-[6px] ring-white">
                <div className="hero-parallax absolute inset-0">
                  <Image
                    src="/images/hero.webp"
                    alt="Profesional de la salud sosteniendo y revisando con cuidado el pie de un paciente"
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 390px, (min-width: 440px) 350px, 78vw"
                    className="hero-zoom object-cover object-[50%_40%]"
                  />
                </div>
              </div>
              <div className="float-a pop-in absolute bottom-2 left-0 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_20px_40px_-20px_rgba(19,38,36,0.5)] ring-1 ring-teal/10 backdrop-blur" style={{ animationDelay: "500ms" }}>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal text-white"><CareIcon name="leaf" className="h-6 w-6" /></span>
                <span className="text-sm font-bold leading-tight text-teal">Bienestar<br /><span className="font-semibold text-muted">de tus pies</span></span>
              </div>
              <a href={WA_URL} {...ext} className="float-b pop-in absolute right-0 top-8 flex min-h-11 items-center gap-2 rounded-full bg-pine px-4 py-2.5 text-sm font-bold text-white shadow-lg" style={{ animationDelay: "650ms" }}>
                <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full rounded-full bg-sand opacity-75 motion-safe:animate-ping" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sand" /></span>
                Escríbenos
              </a>
            </div>
          </div>
        </section>

        {/* CINTA */}
        <div className="marquee overflow-hidden border-y border-teal/10 bg-teal py-4 text-alabaster" aria-label="PodoKaunis en resumen">
          <ul className="marquee-track">
            {[0, 1].map((k) => (
              <li key={k} aria-hidden={k === 1} className="flex shrink-0 items-center">
                {RIBBON.map((s) => (
                  <span key={s} className="flex items-center gap-6 px-3 font-display text-xl italic sm:text-2xl">
                    {s}
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sand" />
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </div>

        {/* ATENCIÓN */}
        <section id="atencion" aria-labelledby="atencion-title" className="relative py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Atención podológica</p>
              <h2 id="atencion-title" className="mt-4 font-display text-[2.2rem] font-medium leading-[1.08] tracking-tight text-teal sm:text-5xl">
                Cuidado para tus pies, <em className="italic">pensado para ti</em>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                ¿Tienes una molestia, una duda o simplemente quieres cuidar tus pies? Escríbenos por WhatsApp y cuéntanos tu necesidad: te orientamos de forma personalizada.
              </p>
            </Reveal>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:gap-5">
              {CARE.map((s, i) => (
                <Reveal as="li" key={s.slug} delay={(i % 2) * 0.08} className="h-full">
                  <article className="care-card flex h-full flex-col rounded-[1.75rem] bg-white p-6 ring-1 ring-teal/10 sm:p-8">
                    <div className="flex items-start justify-between">
                      <span className="icon-wrap flex h-14 w-14 items-center justify-center rounded-[1.25rem] bg-seafoam text-teal">
                        <CareIcon name={s.icon} />
                      </span>
                      <span aria-hidden="true" className="font-display text-2xl italic text-sand">0{i + 1}</span>
                    </div>
                    <h3 className="mt-6 font-display text-[1.5rem] font-medium leading-snug text-teal">{s.title}</h3>
                    <p className="mt-3 flex-1 leading-relaxed text-muted">{s.text}</p>
                    <a
                      href={waLink(s.message)}
                      {...ext}
                      aria-label={`Consultar por ${s.title} en WhatsApp`}
                      className="mt-6 inline-flex min-h-12 items-center justify-between gap-3 rounded-full bg-alabaster px-5 text-sm font-bold text-teal ring-1 ring-teal/10 transition hover:bg-teal hover:text-white"
                    >
                      <span className="flex items-center gap-2"><WhatsAppIcon className="h-5 w-5" />Consultar</span>
                      <ArrowIcon />
                    </a>
                  </article>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* CONSULTA PERSONALIZADA */}
        <section id="consulta" aria-labelledby="consulta-title" className="relative overflow-hidden bg-seafoam py-20 lg:py-28">
          <div aria-hidden="true" className="pebble absolute -right-24 -top-24 h-80 w-80 bg-white/40" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-16">
            <div className="relative pb-20 pr-12 sm:pr-24 lg:pb-24">
              <MaskReveal className="img-zoom relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-[0_30px_60px_-30px_rgba(23,89,82,0.6)]">
                <Image src="/images/consulta.webp" alt="Profesional de la salud examinando el pie de un paciente durante una consulta" fill sizes="(min-width: 1024px) 480px, 85vw" className="object-cover" />
              </MaskReveal>
              <MaskReveal from="right" delay={0.2} className="img-zoom absolute bottom-0 right-0 aspect-[3/4] w-[46%] overflow-hidden rounded-[1.75rem] border-[6px] border-seafoam shadow-[0_30px_60px_-30px_rgba(23,89,82,0.7)]">
                <Image src="/images/bienestar.webp" alt="Manos realizando un masaje relajante en la planta de un pie" fill sizes="(min-width: 1024px) 240px, 42vw" className="object-cover" />
              </MaskReveal>
              <Reveal delay={0.35} className="absolute bottom-3 left-2 flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 text-sm font-bold leading-tight text-teal shadow-lg ring-1 ring-teal/10 sm:left-4">
                <ClockIcon className="h-5 w-5 shrink-0 text-sand-deep" />
                <span>Todos los días<br /><span className="font-semibold text-muted">8 a. m. – 8 p. m.</span></span>
              </Reveal>
            </div>

            <div>
              <Reveal>
                <p className="eyebrow">Consulta personalizada</p>
                <h2 id="consulta-title" className="mt-4 font-display text-[2.2rem] font-medium leading-[1.08] tracking-tight text-teal sm:text-5xl">
                  Primero te escuchamos, <em className="italic">luego te orientamos</em>
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-muted">
                  Cada consulta empieza por conocer lo que necesitas. Cuéntanos por WhatsApp qué te preocupa de tus pies y coordinamos tu visita a PodoKaunis.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <a href={waLink("Hola, quisiera una consulta personalizada en PodoKaunis. Les cuento mi caso:")} {...ext} className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-teal px-7 font-bold text-white transition hover:-translate-y-0.5 hover:bg-teal-2 sm:w-auto">
                  <WhatsAppIcon className="h-6 w-6" />
                  Cuéntanos tu caso
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        {/* CÓMO AGENDAR */}
        <section id="proceso" aria-labelledby="proceso-title" className="relative overflow-hidden py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <Reveal>
                <p className="eyebrow">Cómo agendar</p>
                <h2 id="proceso-title" className="mt-4 font-display text-[2.2rem] font-medium leading-[1.08] tracking-tight text-teal sm:text-5xl">
                  Tu cita, en <em className="italic">tres pasos</em>
                </h2>
              </Reveal>
              <ol className="relative mt-10 space-y-3">
                <span aria-hidden="true" className="absolute bottom-8 left-[1.6rem] top-8 w-px bg-teal/20" />
                {STEPS.map((s, i) => (
                  <Reveal as="li" key={s.n} delay={i * 0.08} className="relative flex gap-5 rounded-2xl p-2">
                    <span className="relative z-10 flex h-[3.2rem] w-[3.2rem] shrink-0 items-center justify-center rounded-full bg-white font-display text-lg italic text-teal ring-1 ring-sand">{s.n}</span>
                    <div className="pt-1.5">
                      <h3 className="font-display text-xl font-medium text-teal">{s.title}</h3>
                      <p className="mt-1.5 leading-relaxed text-muted">{s.text}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
              <Reveal delay={0.2}>
                <a href={WA_URL} {...ext} className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-teal px-7 font-bold text-white transition hover:-translate-y-0.5 hover:bg-teal-2 sm:w-auto">
                  <WhatsAppIcon className="h-6 w-6" />
                  Empezar por WhatsApp
                </a>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="relative">
              <Parallax range={5} className="relative aspect-[4/3] rounded-[2rem] bg-seafoam shadow-[0_30px_60px_-30px_rgba(23,89,82,0.5)] sm:aspect-[3/2]">
                <Image src="/images/cuidado.webp" alt="Sesión de cuidado y masaje de pies en un ambiente tranquilo y luminoso" fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover" />
              </Parallax>
              <div className="absolute -bottom-6 left-4 right-4 rounded-2xl bg-pine px-5 py-4 text-alabaster shadow-xl sm:left-8 sm:right-auto sm:max-w-xs">
                <p className="font-display text-lg italic">¿Tienes una consulta específica?</p>
                <a href={waLink("Hola, tengo una consulta sobre el cuidado de mis pies y quisiera saber si PodoKaunis puede ayudarme:")} {...ext} className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-sand-soft underline underline-offset-4">
                  Pregúntanos por WhatsApp <ArrowIcon />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* PREGUNTAS */}
        <section id="preguntas" aria-labelledby="preguntas-title" className="bg-white py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow">Preguntas frecuentes</p>
              <h2 id="preguntas-title" className="mt-4 font-display text-[2.2rem] font-medium leading-[1.08] tracking-tight text-teal sm:text-5xl">
                Antes de <em className="italic">tu visita</em>
              </h2>
              <p className="mt-5 leading-relaxed text-muted">Si tu pregunta no está aquí, escríbenos por WhatsApp.</p>
            </Reveal>
            <div className="divide-y divide-teal/10 border-y border-teal/10">
              {FAQ.map((f, i) => (
                <Reveal key={f.q} delay={i * 0.05}>
                  <details className="faq group">
                    <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 font-display text-lg font-medium text-teal sm:text-xl">
                      {f.q}
                      <span className="faq-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-seafoam text-teal"><PlusIcon /></span>
                    </summary>
                    <p className="pb-5 pr-12 leading-relaxed text-muted">{f.a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* UBICACIÓN */}
        <section id="ubicacion" aria-labelledby="ubicacion-title" className="py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <Reveal>
              <p className="eyebrow">Visítanos</p>
              <h2 id="ubicacion-title" className="mt-4 font-display text-[2.2rem] font-medium leading-[1.08] tracking-tight text-teal sm:text-5xl">
                Te esperamos en <em className="italic">San Miguel</em>
              </h2>
              <address className="mt-8 not-italic">
                <div className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-teal/10">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-seafoam text-teal"><PinIcon /></span>
                  <p className="leading-relaxed">
                    <span className="font-bold text-teal">{BIZ.street}</span>
                    <br />
                    <span className="text-muted">San Miguel {BIZ.postalCode}, Lima, Perú</span>
                  </p>
                </div>
              </address>
              <div className="mt-3 rounded-2xl bg-white p-5 ring-1 ring-teal/10">
                <h3 className="flex items-center gap-3 font-bold text-teal">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-seafoam"><ClockIcon /></span>
                  Horario de atención
                </h3>
                <p className="mt-4 font-display text-2xl text-teal">Todos los días <span className="text-muted">·</span> 8:00 a. m. – 8:00 p. m.</p>
                <ul aria-label="Días de atención" className="mt-4 grid grid-cols-7 gap-1.5 text-center text-[0.72rem] font-bold text-teal">
                  {DAYS.map((d) => (
                    <li key={d} className="rounded-xl bg-seafoam px-1 py-2">
                      <span aria-hidden="true">{d.slice(0, 3)}</span>
                      <span className="sr-only">{d}: 8:00 a. m. – 8:00 p. m.</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={BIZ.maps} {...ext} className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-teal px-6 py-3 font-bold text-white transition hover:bg-teal-2">
                  <PinIcon /> Cómo llegar
                </a>
                <a href={`tel:${BIZ.phoneTel}`} className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-teal/25 bg-white px-6 py-3 font-bold text-teal transition hover:border-teal">
                  <PhoneIcon /> Llamar al {BIZ.phoneDisplay}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.15} className="relative min-h-[22rem] overflow-hidden rounded-[1.75rem] bg-seafoam ring-1 ring-teal/10 lg:min-h-full">
              <iframe
                title={`Mapa de ubicación de ${BIZ.short} en San Miguel`}
                src={BIZ.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
            </Reveal>
          </div>
        </section>

        {/* CTA FINAL */}
        <section aria-labelledby="cta-title" className="px-4 pb-20 sm:px-5 lg:pb-28">
          <Reveal className="teal-bg on-dark relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 py-14 text-center text-white sm:px-12 lg:py-20">
            <div aria-hidden="true" className="pebble absolute -left-16 -top-16 h-56 w-56 border border-sand/30" />
            <div aria-hidden="true" className="pebble absolute -bottom-24 -right-10 h-72 w-72 border border-white/15" />
            <div className="relative">
              <p className="eyebrow eyebrow-dark justify-center">PodoKaunis · Podología</p>
              <h2 id="cta-title" className="mx-auto mt-4 max-w-2xl font-display text-[2.1rem] font-medium leading-[1.08] tracking-tight sm:text-5xl">
                Da el primer paso hacia el <em className="italic text-sand-soft">bienestar de tus pies</em>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/90">
                Escríbenos por WhatsApp, cuéntanos qué necesitas y coordinamos tu cita. Atendemos todos los días de 8:00 a. m. a 8:00 p. m.
              </p>
              <a href={WA_URL} {...ext} className="mt-8 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-white px-8 font-bold text-teal transition hover:-translate-y-0.5 hover:bg-sand-soft">
                <WhatsAppIcon className="h-6 w-6" />
                Escribir por WhatsApp
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="on-dark bg-pine pb-24 pt-14 text-alabaster/85 sm:pb-14">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl font-medium text-white">PodoKaunis</p>
            <p className="mt-1 text-sm">Podología · San Miguel, Lima</p>
            <a href={WA_URL} {...ext} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-semibold text-white transition hover:bg-white/10">
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp {BIZ.phoneDisplay}
            </a>
          </div>
          <div className="text-sm leading-relaxed">
            <h2 className="font-bold uppercase tracking-[0.16em] text-white">Ubicación</h2>
            <p className="mt-3">{BIZ.street}<br />San Miguel {BIZ.postalCode}, Lima, Perú</p>
            <p className="mt-2"><a href={`tel:${BIZ.phoneTel}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{BIZ.phoneDisplay}</a></p>
          </div>
          <div className="text-sm leading-relaxed">
            <h2 className="font-bold uppercase tracking-[0.16em] text-white">Horario</h2>
            <p className="mt-3">Todos los días<br />8:00 a. m. – 8:00 p. m.</p>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-white/10 px-5 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>Sitio de demostración · <Link href="/creditos" className="inline-flex min-h-11 items-center underline underline-offset-4">Créditos de fotos</Link></p>
          <p>Diseñado por <a href="https://bitanalitica.com" {...ext} className="inline-flex min-h-11 items-center font-bold text-white underline underline-offset-4">Bitanalitica.com</a></p>
        </div>
      </footer>
      <WhatsAppFab />
    </>
  );
}
