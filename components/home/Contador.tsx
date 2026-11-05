"use client";

import { useEffect, useRef, useState } from "react";
import { formatearMiles } from "@/lib/cifras";

/*
  Número que cuenta de 0 al valor al entrar en pantalla (NUEVO 01/11/2026).
  El HTML del servidor ya trae el valor final (SEO, sin JS); el conteo es
  un añadido. Se anima una sola vez. Con "reducir movimiento" no cuenta.
*/

type Props = {
  hasta: number;
  prefijo?: string;
  sufijo?: string;
  duracion?: number;
  className?: string;
};

export default function Contador({
  hasta,
  prefijo = "",
  sufijo = "",
  duracion = 1800,
  className = "",
}: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [valor, setValor] = useState(hasta);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    let cuadro = 0;
    const observador = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        observador.disconnect();

        const inicio = performance.now();
        const animar = (ahora: number) => {
          const t = Math.min((ahora - inicio) / duracion, 1);
          const suavizado = 1 - Math.pow(1 - t, 3); // easeOutCubic
          setValor(Math.round(hasta * suavizado));
          if (t < 1) cuadro = requestAnimationFrame(animar);
        };
        setValor(0);
        cuadro = requestAnimationFrame(animar);
      },
      { threshold: 0.6 },
    );
    observador.observe(el);

    return () => {
      observador.disconnect();
      cancelAnimationFrame(cuadro);
    };
  }, [hasta, duracion]);

  return (
    <span ref={ref} className={className}>
      {prefijo}
      {formatearMiles(valor)}
      {sufijo}
    </span>
  );
}