"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/*
  Aparición suave al hacer scroll (NUEVO 01/11/2026).

  Diseñado para fallar "hacia lo visible": el HTML del servidor se pinta
  completo. Solo cuando el componente ya hidrató Y el bloque está fuera de
  pantalla se oculta, y se vuelve a mostrar al entrar en vista. Así:
    - sin JavaScript el contenido se ve igual,
    - lo que ya está a la vista al cargar (el hero) nunca parpadea,
    - con "reducir movimiento" activado no se anima nada.
*/

type Props = {
  children: ReactNode;
  className?: string;
  /** Retraso en ms — útil para escalonar tarjetas de una misma fila */
  retraso?: number;
  desde?: "abajo" | "izquierda" | "derecha";
  /** Etiqueta HTML a usar (por defecto div) */
  como?: "div" | "section" | "li" | "article";
};

export default function Reveal({
  children,
  className = "",
  retraso = 0,
  desde = "abajo",
  como = "div",
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  // "visible" por defecto: es lo que ve el HTML del servidor y quien no tiene JS
  const [estado, setEstado] = useState<"inicial" | "oculto" | "visible">("inicial");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducirMovimiento || typeof IntersectionObserver === "undefined") return;

    // Si ya está a la vista al cargar, no se esconde (evita el parpadeo)
    const caja = el.getBoundingClientRect();
    if (caja.top < window.innerHeight * 0.92 && caja.bottom > 0) return;

    setEstado("oculto");

    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          setEstado("visible");
          observador.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  const claseEstado =
    estado === "oculto"
      ? `reveal-oculto ${desde === "izquierda" ? "reveal-desde-izquierda" : desde === "derecha" ? "reveal-desde-derecha" : ""}`
      : estado === "visible"
        ? "reveal-visible"
        : "";

  const Etiqueta = como as "div";
  return (
    <Etiqueta
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`reveal ${claseEstado} ${className}`}
      style={{ "--reveal-delay": `${retraso}ms` } as CSSProperties}
    >
      {children}
    </Etiqueta>
  );
}