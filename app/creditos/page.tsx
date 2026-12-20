import type { Metadata } from "next";
import Link from "next/link";
import { CREDITS, BIZ } from "@/lib/info";

export const metadata: Metadata = {
  title: "Créditos de fotografías · PodoKaunis",
  description: "Créditos y licencias de las fotografías usadas en este sitio de demostración.",
  alternates: { canonical: "/creditos" },
};

export default function Creditos() {
  return (
    <main id="contenido" className="mx-auto max-w-4xl px-5 py-16 lg:py-24">
      <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-teal underline underline-offset-4">← Volver al inicio</Link>
      <h1 className="mt-6 font-display text-4xl font-medium tracking-tight text-teal sm:text-5xl">Créditos de fotografías</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">
        Todas las fotos provienen de <a className="font-semibold text-teal underline underline-offset-4" href="https://www.pexels.com">Pexels</a> y se usan bajo la{" "}
        <a className="font-semibold text-teal underline underline-offset-4" href="https://www.pexels.com/license/">Licencia Pexels</a> (uso gratuito, incluido el comercial). Fueron convertidas a WebP. Son ilustrativas y no corresponden a {BIZ.name} ni a su equipo. Este es un sitio de demostración.
      </p>
      <div className="mt-10 overflow-x-auto rounded-2xl ring-1 ring-teal/15">
        <table className="w-full min-w-[34rem] text-left text-sm">
          <caption className="sr-only">Fotografías, fotógrafo y página de origen</caption>
          <thead className="bg-teal text-white">
            <tr>
              <th scope="col" className="px-4 py-3">Uso</th>
              <th scope="col" className="px-4 py-3">Fotógrafo/a</th>
              <th scope="col" className="px-4 py-3">Página de origen</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-teal/10 bg-white">
            {CREDITS.map((c) => (
              <tr key={c.file}>
                <td className="px-4 py-3 align-top">{c.use}</td>
                <td className="px-4 py-3 align-top font-semibold">{c.photographer}</td>
                <td className="px-4 py-3 align-top"><a href={c.url} target="_blank" rel="noopener noreferrer" className="break-all text-teal underline underline-offset-4">{c.url.replace("https://www.", "")}</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-10 text-sm text-muted">Diseñado por <a href="https://bitanalitica.com" className="font-bold text-teal underline underline-offset-4">Bitanalitica.com</a></p>
    </main>
  );
}
