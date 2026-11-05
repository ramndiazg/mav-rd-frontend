"use client";

import { useEffect, useRef, useState } from "react";

/*
  Carretera con el carrito de la marca cruzándola (NUEVO 01/11/2026).
  Mismo carrito rosa del dashboard (ProgresoCarretera). Cruza una sola vez,
  cuando la franja entra en pantalla, y sale por el otro lado (la carretera
  sigue con sus rayas en movimiento). Con "reducir movimiento" el carro
  queda quieto a mitad de camino.
*/

export default function CarreteraConCarro() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [cruzando, setCruzando] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          setCruzando(true);
          observador.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative h-10 w-full overflow-hidden bg-white"
    >
      {/* Asfalto */}
      <div className="absolute inset-x-0 bottom-0 h-3 bg-[#2c2c2a]" />
      <div className="road-divider absolute inset-x-0 bottom-[5px] opacity-90" />

      {/* Carrito — sin animación queda a mitad de camino (ver globals.css) */}
      <div
        className={`absolute bottom-[7px] ${cruzando ? "carro-cruza" : "left-[-64px] motion-reduce:left-1/2"}`}
      >
        <svg width="56" height="32" viewBox="-28 -14 56 32">
          <ellipse cx="0" cy="15" rx="20" ry="3" fill="#000" opacity="0.2" />
          <g className="carrito-idle">
            <rect x="-22" y="-9" width="44" height="18" rx="8" fill="#d6336c" />
            <rect x="-13" y="-5" width="12" height="7" rx="2" fill="#fbe4ec" opacity="0.85" />
            <rect x="3" y="-5" width="9" height="7" rx="2" fill="#fbe4ec" opacity="0.6" />
            <circle cx="-10" cy="11" r="6" fill="#2c2c2a" />
            <circle cx="10" cy="11" r="6" fill="#2c2c2a" />
            <circle cx="-10" cy="11" r="2" fill="#9a9a96" />
            <circle cx="10" cy="11" r="2" fill="#9a9a96" />
            <circle cx="21" cy="0" r="2" fill="#ffc629" />
          </g>
        </svg>
      </div>
    </div>
  );
}