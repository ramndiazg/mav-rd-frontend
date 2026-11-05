"use client";

import { useEffect, useState } from "react";

/*
  Frase que se escribe y se borra letra a letra (NUEVO 01/11/2026).

  - El HTML del servidor trae la primera palabra COMPLETA (SEO, sin JS y
    sin parpadeo al cargar); el efecto arranca ya hidratado.
  - Lectores de pantalla: leen solo la primera palabra, una vez. El texto
    que cambia va aria-hidden para no "tartamudear" en voz alta.
  - Con "reducir movimiento" se queda quieta en la primera palabra.
*/

type Props = {
  palabras: string[];
  className?: string;
  /** ms por letra al escribir / al borrar / pausa con la palabra completa */
  velocidadEscribir?: number;
  velocidadBorrar?: number;
  pausa?: number;
};

export default function Typewriter({
  palabras,
  className = "",
  velocidadEscribir = 75,
  velocidadBorrar = 40,
  pausa = 2200,
}: Props) {
  const [texto, setTexto] = useState(palabras[0] ?? "");

  useEffect(() => {
    if (palabras.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let indice = 0;
    let largo = palabras[0].length;
    let fase: "pausa" | "borrando" | "escribiendo" = "pausa";
    let temporizador: ReturnType<typeof setTimeout>;

    const paso = () => {
      if (fase === "pausa") {
        fase = "borrando";
        temporizador = setTimeout(paso, 0);
        return;
      }

      if (fase === "borrando") {
        largo -= 1;
        setTexto(palabras[indice].slice(0, Math.max(largo, 0)));
        if (largo <= 0) {
          indice = (indice + 1) % palabras.length;
          fase = "escribiendo";
          temporizador = setTimeout(paso, 280);
        } else {
          temporizador = setTimeout(paso, velocidadBorrar);
        }
        return;
      }

      // escribiendo
      largo += 1;
      setTexto(palabras[indice].slice(0, largo));
      if (largo >= palabras[indice].length) {
        fase = "pausa";
        temporizador = setTimeout(paso, pausa);
      } else {
        temporizador = setTimeout(paso, velocidadEscribir);
      }
    };

    // Primera palabra visible un rato antes de empezar a borrarla
    temporizador = setTimeout(paso, pausa);
    return () => clearTimeout(temporizador);
  }, [palabras, velocidadEscribir, velocidadBorrar, pausa]);

  return (
    <span className={className}>
      <span className="sr-only">{palabras[0]}</span>
      <span aria-hidden="true">
        {texto}
        <span className="cursor-parpadeo ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.14em] bg-brand-yellow" />
      </span>
    </span>
  );
}