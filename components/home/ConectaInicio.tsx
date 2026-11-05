import { ArrowUpRight, Mail } from "lucide-react";
import Reveal from "@/components/home/Reveal";
import IconoRed, { FONDO_RED } from "@/components/ui/IconosRedes";
import type { ContactoPublico } from "@/lib/contacto";

/*
  Franja "Escríbenos y síguenos" del Home (NUEVO 01/11/2026).

  Tarjetas grandes y táctiles (no una fila de íconos sueltos): cada una dice
  qué es y a dónde lleva. WhatsApp va primero porque es una ACCIÓN (resolver
  una duda), las redes son para seguir el contenido. El contacto se mantiene
  mínimo a propósito: las sedes de práctica no se publican, la persona ve su
  conductor asignado dentro de su cuenta al terminar el curso.

  Todo lo que aparece sale del admin; lo que no esté configurado (o tenga un
  enlace inválido) simplemente no se muestra. Si no hay nada, la franja
  entera desaparece.
*/

const claseTarjeta =
  "group relative flex items-center gap-4 rounded-2xl border border-brand-blue/10 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-blue/25 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

export default function ConectaInicio({ contacto }: { contacto: ContactoPublico }) {
  const { whatsappHref, redes, email } = contacto;
  if (!whatsappHref && redes.length === 0 && !email) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <Reveal>
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-brand-blue">
            Estamos cerca de ti
          </h2>
          <p className="mt-3 text-neutral-text/80">
            Resuelve tus dudas por WhatsApp y sigue nuestro contenido de
            educación vial en redes.
          </p>
        </div>
      </Reveal>

      {(whatsappHref || redes.length > 0) && (
        <ul className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-4">
          {whatsappHref && (
            <Reveal como="li" retraso={0}>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={claseTarjeta}
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white ${FONDO_RED.whatsapp}`}
                >
                  <IconoRed red="whatsapp" className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-sm font-semibold text-brand-blue">
                    WhatsApp
                  </span>
                  <span className="block truncate text-sm text-neutral-text/70">
                    Escríbenos tus dudas
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="absolute right-3 top-3 h-4 w-4 text-brand-blue/35 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-blue"
                />
              </a>
            </Reveal>
          )}

          {redes.map((red, i) => (
            <Reveal como="li" key={red.red} retraso={(i + (whatsappHref ? 1 : 0)) * 100}>
              <a
                href={red.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${red.nombre}: ${red.usuario} (se abre en una pestaña nueva)`}
                className={claseTarjeta}
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white ${FONDO_RED[red.red]}`}
                >
                  <IconoRed red={red.red} className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-sm font-semibold text-brand-blue">
                    {red.nombre}
                  </span>
                  <span className="block truncate text-sm text-neutral-text/70">
                    {red.usuario}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="absolute right-3 top-3 h-4 w-4 text-brand-blue/35 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-blue"
                />
              </a>
            </Reveal>
          ))}
        </ul>
      )}

      {email && (
        <Reveal retraso={300}>
          <p className="mt-6 flex flex-wrap items-center gap-2 text-sm text-neutral-text/80">
            <Mail size={16} aria-hidden="true" className="text-brand-blue" />
            ¿Prefieres escribir un correo?
            <a
              href={`mailto:${email}`}
              className="font-semibold text-brand-blue underline-offset-4 hover:underline"
            >
              {email}
            </a>
          </p>
        </Reveal>
      )}
    </section>
  );
}