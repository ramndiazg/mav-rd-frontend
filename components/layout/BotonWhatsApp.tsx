"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import IconoRed, { FONDO_RED } from "@/components/ui/IconosRedes";

/*
  Botón flotante de WhatsApp (NUEVO 01/11/2026).

  Decisiones (basadas en las guías de botones de chat web):
  - Abajo a la derecha, verde WhatsApp (se reconoce al instante), 56px de
    alto (mínimo táctil recomendado: 44px).
  - Mensaje precargado (viene del admin) para que se sepa de dónde llega la
    persona.
  - Entra con retraso para no competir con la carga inicial. En escritorio
    muestra la etiqueta unos segundos y luego se encoge a un círculo; al
    pasar el mouse o enfocarlo con teclado se vuelve a expandir. En móvil
    es siempre un círculo (no tapa contenido).
  - Solo en páginas PÚBLICAS: no aparece en /us (tiene su propio sitio),
    exámenes, aula virtual, dashboard ni paneles — ahí estorba.
*/

const RUTAS_PUBLICAS = [
  "/",
  "/acerca-de-nosotros",
  "/kit-preparacion",
  "/empresas",
  "/escolar",
  "/noticias",
  "/testimonios",
  "/faq",
  "/inscripcion",
  "/verificar-diploma",
  "/registro",
  "/login",
];

function esRutaPublica(ruta: string) {
  return RUTAS_PUBLICAS.some((r) => (r === "/" ? ruta === "/" : ruta === r || ruta.startsWith(`${r}/`)));
}

export default function BotonWhatsApp({ href }: { href: string | null }) {
  const pathname = usePathname();
  const [etiquetaAbierta, setEtiquetaAbierta] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setEtiquetaAbierta(false), 7000);
    return () => clearTimeout(t);
  }, []);

  if (!href || !esRutaPublica(pathname)) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp a Muvo RD Vial (se abre en una pestaña nueva)"
      style={{
        bottom: "calc(1rem + env(safe-area-inset-bottom))",
        right: "calc(1rem + env(safe-area-inset-right))",
      }}
      className={`wa-entrada group fixed z-40 flex h-14 items-center rounded-full text-white shadow-lg shadow-black/25 transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] motion-reduce:transition-none motion-reduce:hover:scale-100 ${FONDO_RED.whatsapp}`}
    >
      <span
        aria-hidden="true"
        className={`overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-500 max-sm:hidden motion-reduce:transition-none ${etiquetaAbierta
          ? "max-w-[12rem] pl-5 opacity-100"
          : "max-w-0 opacity-0 group-hover:max-w-[12rem] group-hover:pl-5 group-hover:opacity-100 group-focus-visible:max-w-[12rem] group-focus-visible:pl-5 group-focus-visible:opacity-100"
          }`}
      >
        ¿Dudas? Escríbenos
      </span>

      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center">
        {/* Anillo que pulsa alrededor del círculo del ícono (no de toda la
            píldora, que se veía como un halo enorme) */}
        <span
          aria-hidden="true"
          className={`wa-pulso pointer-events-none absolute inset-0 rounded-full ${FONDO_RED.whatsapp}`}
        />
        <IconoRed red="whatsapp" className="relative h-7 w-7" />
      </span>
    </a>
  );
}