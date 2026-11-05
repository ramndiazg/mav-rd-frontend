"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { CIFRAS_POR_DEFECTO, type Cifra } from "@/lib/cifras";

/*
  Editor de las cifras del inicio (NUEVO 01/11/2026).

  Ejemplo: "+50,000 — mujeres han aprendido a conducir". Un número "cuenta"
  de 0 al valor cuando la persona llega a esa parte de la página; un texto
  fijo (como "Desde 2017") se muestra tal cual. Para actualizar los 50,000
  basta con cambiar el número aquí.
*/

type Props = {
  inicial: Cifra[];
  existe: boolean;
  guardando: boolean;
  onGuardar: (json: string) => void;
};

const MAX_CIFRAS = 4;

export default function EditorCifras({ inicial, existe, guardando, onGuardar }: Props) {
  const [items, setItems] = useState<Cifra[]>(inicial);
  const [guardadoJson, setGuardadoJson] = useState(JSON.stringify(inicial));

  const hayCambios = !existe || JSON.stringify(items) !== guardadoJson;

  const errores = items.map((c) => {
    if (!c.etiqueta.trim()) return "Falta la descripción.";
    if (!c.valor.trim()) return "Falta el valor.";
    if (c.modo === "numero" && !/^\d{1,9}$/.test(c.valor.trim()))
      return "En modo número solo se permiten dígitos (sin comas ni puntos).";
    return null;
  });
  const hayErrores = errores.some(Boolean) || items.length === 0;

  function actualizar(indice: number, cambio: Partial<Cifra>) {
    setItems((prev) => prev.map((it, i) => (i === indice ? { ...it, ...cambio } : it)));
  }
  function mover(indice: number, delta: -1 | 1) {
    setItems((prev) => {
      const destino = indice + delta;
      if (destino < 0 || destino >= prev.length) return prev;
      const copia = [...prev];
      [copia[indice], copia[destino]] = [copia[destino], copia[indice]];
      return copia;
    });
  }

  function guardar() {
    const limpio = items.map((c) => ({
      ...c,
      valor: c.valor.trim(),
      etiqueta: c.etiqueta.trim(),
    }));
    setGuardadoJson(JSON.stringify(limpio));
    onGuardar(JSON.stringify(limpio));
  }

  return (
    <div className="rounded-xl bg-white border border-neutral-bg p-5">
      <p className="text-sm font-medium text-brand-blue mb-1">Cifras del inicio</p>
      <p className="text-xs text-neutral-text mb-4">
        Aparecen en una franja justo debajo de la portada. Máximo {MAX_CIFRAS}. Usa solo datos que
        puedas respaldar: si una cifra cambia, actualízala aquí.
      </p>

      <div className="grid gap-3 mb-3">
        {items.map((cifra, i) => (
          <div key={i} className="rounded-lg border border-neutral-bg p-3">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-medium text-neutral-text">Cifra {i + 1}</span>

              <select
                value={cifra.modo}
                onChange={(e) => actualizar(i, { modo: e.target.value as Cifra["modo"] })}
                className="rounded-lg border border-neutral-bg px-2 py-1.5 text-sm"
                aria-label="Tipo de cifra"
              >
                <option value="numero">Número que cuenta</option>
                <option value="texto">Texto fijo</option>
              </select>

              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => mover(i, -1)}
                  disabled={i === 0}
                  aria-label="Subir"
                  className="rounded-lg border border-neutral-bg p-1.5 text-brand-blue disabled:opacity-30"
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => mover(i, 1)}
                  disabled={i === items.length - 1}
                  aria-label="Bajar"
                  className="rounded-lg border border-neutral-bg p-1.5 text-brand-blue disabled:opacity-30"
                >
                  <ArrowDown size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setItems((prev) => prev.filter((_, idx) => idx !== i))}
                  className="text-xs text-brand-pink hover:underline px-1"
                >
                  Quitar
                </button>
              </div>
            </div>

            <div className="flex gap-2 mb-2">
              {cifra.modo === "numero" && (
                <input
                  type="text"
                  value={cifra.prefijo}
                  onChange={(e) => actualizar(i, { prefijo: e.target.value })}
                  placeholder="+"
                  maxLength={3}
                  aria-label="Símbolo antes del número"
                  className="w-16 rounded-lg border border-neutral-bg px-3 py-2 text-sm"
                />
              )}
              <input
                type="text"
                inputMode={cifra.modo === "numero" ? "numeric" : "text"}
                value={cifra.valor}
                onChange={(e) => actualizar(i, { valor: e.target.value })}
                placeholder={cifra.modo === "numero" ? "50000" : "Desde 2017"}
                aria-label="Valor"
                className="flex-1 rounded-lg border border-neutral-bg px-3 py-2 text-sm"
              />
            </div>

            <input
              type="text"
              value={cifra.etiqueta}
              onChange={(e) => actualizar(i, { etiqueta: e.target.value })}
              placeholder="Descripción corta que va debajo de la cifra"
              aria-label="Descripción"
              className="w-full rounded-lg border border-neutral-bg px-3 py-2 text-sm"
            />

            {errores[i] && <p className="mt-1.5 text-xs text-brand-pink">{errores[i]}</p>}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() =>
            setItems((prev) => [...prev, { modo: "numero", valor: "", prefijo: "", etiqueta: "" }])
          }
          disabled={items.length >= MAX_CIFRAS}
          className="text-sm text-brand-blue-light hover:underline disabled:opacity-40 disabled:no-underline"
        >
          + Agregar cifra
        </button>
        <button
          type="button"
          onClick={() => setItems(CIFRAS_POR_DEFECTO)}
          className="text-xs text-neutral-text hover:underline"
        >
          Restaurar valores originales
        </button>

        {hayCambios && (
          <button
            type="button"
            onClick={guardar}
            disabled={guardando || hayErrores}
            className="rounded-lg bg-brand-pink text-white text-sm px-4 py-2 font-medium hover:opacity-90 disabled:opacity-60"
          >
            {guardando ? "Guardando..." : existe ? "Guardar cambios" : "Guardar"}
          </button>
        )}
      </div>
    </div>
  );
}