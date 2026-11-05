"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";
import IconoRed, { HOVER_RED } from "@/components/ui/IconosRedes";
import type { ContactoPublico } from "@/lib/contacto";

// ACTUALIZADO (01/11/2026): recibe el contacto desde layout.tsx (se lee de
// /api/contenido y lo edita la fundadora en el admin). Si no hay redes ni
// correo configurados, la fila de contacto no se muestra.
export default function Footer({ contacto }: { contacto?: ContactoPublico }) {
  // NUEVO (24/10/2026): en /us el pie es otro (components/us/UsFooter.tsx).
  // Este archivo pasa a ser componente cliente solo para poder leer la ruta.
  const pathname = usePathname();
  if (pathname === "/us" || pathname.startsWith("/us/")) return null;

  return (
    <footer className="bg-brand-blue text-white/80">
      <div className="road-divider" />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* CORREGIDO (17/09/2026): Muvo y la Fundación estaban mezcladas en
            un solo párrafo, lo que hacía parecer que la fundación era dueña
            de todo el sitio. Se separan en dos bloques propios: Muvo como
            la escuela, la Fundación como entidad aparte que respalda un
            plan específico. */}
        <div>
          <p className="font-display text-base font-semibold text-white">
            Muvo RD Vial
          </p>
          <p className="mt-2 text-sm leading-relaxed">
            Escuela de formación vial en Santo Domingo, República Dominicana,
            fundada por María Díaz el 25 de noviembre de 2017. Formamos
            conductoras y conductores seguros, con cursos teóricos y
            prácticos alineados a la Ley 63-17 y al INTRANT.
          </p>
        </div>

        <div>
          <p className="font-display text-base font-semibold text-white">
            Fundación Mujeres al Volante RD
          </p>
          <p className="mt-2 text-sm leading-relaxed">
            Fundación sin fines de lucro, subsidiaria del plan Mujeres al
            Volante — nuestro aporte a la comunidad para que aprender a
            manejar nunca sea una barrera.
          </p>
        </div>

        <div>
          <p className="font-display text-sm font-semibold text-white">
            Enlaces rápidos
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/kit-preparacion" className="hover:text-white">
                Kit de Preparación INTRANT
              </Link>
            </li>
            <li>
              <Link href="/testimonios" className="hover:text-white">
                Testimonios
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-white">
                Preguntas Frecuentes
              </Link>
            </li>
            <li>
              <Link href="/verificar-diploma" className="hover:text-white">
                Verificar un diploma
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-semibold text-white">
            Cuenta
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/login" className="hover:text-white">
                Iniciar sesión
              </Link>
            </li>
            <li>
              <Link href="/registro" className="hover:text-white">
                Crear cuenta gratis
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {contacto && (contacto.redes.length > 0 || contacto.email) && (
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row">
            {contacto.redes.length > 0 && (
              <div className="flex items-center gap-3">
                <span className="font-display text-sm font-semibold text-white">
                  Síguenos
                </span>
                <ul className="flex items-center gap-2">
                  {contacto.redes.map((red) => (
                    <li key={red.red}>
                      <a
                        href={red.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${red.nombre} (se abre en una pestaña nueva)`}
                        title={red.nombre}
                        className={`flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${HOVER_RED[red.red]}`}
                      >
                        <IconoRed red={red.red} className="h-5 w-5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {contacto.email && (
              <a
                href={`mailto:${contacto.email}`}
                className="flex items-center gap-2 text-sm text-white/80 transition hover:text-white"
              >
                <Mail size={16} aria-hidden="true" />
                {contacto.email}
              </a>
            )}
          </div>
        </div>
      )}

      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/60">
        <p>
          © {new Date().getFullYear()} Muvo RD Vial. Todos los derechos
          reservados.
        </p>

        {/* <p className="mt-1">
          Desarrollado por{" "}
          <a
            href="mailto:ramndiaz@gmail.com"
            className="text-white/80 hover:text-white hover:underline"
          >
            Ramón Díaz
          </a>
        </p> */}
      </div>
    </footer>
  );
}