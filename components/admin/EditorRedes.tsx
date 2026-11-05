"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Check, X } from "lucide-react";
import IconoRed from "@/components/ui/IconosRedes";
import {
  REDES_DISPONIBLES,
  urlSeguraDeRed,
  type RedConfigurada,
  type RedSocialId,
} from "@/lib/contacto";

/*
  Editor de redes sociales (NUEVO 01/11/2026) — para /admin/contenido-pagina.

  La fundadora elige la red, pega el enlace, decide si se muestra y las
  ordena con las flechas. Agregar una red nueva en el futuro (p. ej. TikTok)
  o quitar una es solo cuestión de usar este formulario: no hay que tocar
  código. El orden de la lista es el orden en pantalla.
*/

type Props = {
  inicial: RedConfigurada[];
  /** true si el bloque ya existe en la base (PATCH) o hay que crearlo (POST) */
  existe: boolean;
  guardando: boolean;
  onGuardar: (json: string) => void;
};

const MAX_RECOMENDADO = 5;

export default function EditorRedes({ inicial, existe, guardando, onGuardar }: Props) {
  const [items, setItems] = useState<RedConfigurada[]>(inicial);
  const [guardadoJson, setGuardadoJson] = useState(JSON.stringify(inicial));

  const jsonActual = JSON.stringify(items);
  const hayCambios = !existe || jsonActual !== guardadoJson;

  const usadas = new Set(items.map((i) => i.red));
  const quedanRedes = REDES_DISPONIBLES.some((r) => !usadas.has(r.id));
  const visibles = items.filter((i) => i.visible).length;

  // Un enlace solo se exige válido si la red se va a mostrar
  const hayEnlaceInvalido = items.some((i) => i.visible && !urlSeguraDeRed(i.red, i.url));

  function actualizar(indice: number, cambio: Partial<RedConfigurada>) {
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
  function quitar(indice: number) {
    setItems((prev) => prev.filter((_, i) => i !== indice));
  }
  function agregar() {
    const libre = REDES_DISPONIBLES.find((r) => !usadas.has(r.id));
    if (!libre) return;
    setItems((prev) => [...prev, { red: libre.id, url: "", visible: true }]);
  }

  function guardar() {
    const limpio = items.map((i) => ({ ...i, url: i.url.trim() }));
    setGuardadoJson(JSON.stringify(limpio));
    onGuardar(JSON.stringify(limpio));
  }

  return (
    <div className="rounded-xl bg-white border border-neutral-bg p-5">
      <p className="text-sm font-medium text-brand-blue mb-1">Redes sociales</p>
      <p className="text-xs text-neutral-text mb-4">
        Se muestran en la franja &quot;Estamos cerca de ti&quot; del inicio y en el pie de página,
        en el orden de esta lista. Pega el enlace completo del perfil (empieza por https://).
      </p>

      <div className="grid gap-3 mb-3">
        {items.length === 0 && (
          <p className="text-sm text-neutral-text">
            No hay redes configuradas. Usa &quot;+ Agregar red&quot;.
          </p>
        )}

        {items.map((item, i) => {
          const definicion = REDES_DISPONIBLES.find((r) => r.id === item.red);
          const valida = !!urlSeguraDeRed(item.red, item.url);
          const hayTexto = item.url.trim().length > 0;

          return (
            <div
              key={item.red}
              className={`rounded-lg border p-3 ${item.visible ? "border-neutral-bg" : "border-dashed border-neutral-bg bg-neutral-bg/40"}`}
            >
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-blue text-white">
                  <IconoRed red={item.red} className="h-4 w-4" />
                </span>

                <select
                  value={item.red}
                  onChange={(e) => actualizar(i, { red: e.target.value as RedSocialId })}
                  className="rounded-lg border border-neutral-bg px-2 py-1.5 text-sm"
                  aria-label="Red social"
                >
                  {REDES_DISPONIBLES.filter((r) => r.id === item.red || !usadas.has(r.id)).map(
                    (r) => (
                      <option key={r.id} value={r.id}>
                        {r.nombre}
                      </option>
                    ),
                  )}
                </select>

                <label className="ml-auto flex items-center gap-1.5 text-xs text-neutral-text">
                  <input
                    type="checkbox"
                    checked={item.visible}
                    onChange={(e) => actualizar(i, { visible: e.target.checked })}
                  />
                  Mostrar
                </label>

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
                  onClick={() => quitar(i)}
                  className="text-xs text-brand-pink hover:underline px-1"
                >
                  Quitar
                </button>
              </div>

              <input
                type="url"
                inputMode="url"
                value={item.url}
                onChange={(e) => actualizar(i, { url: e.target.value })}
                placeholder={definicion?.ejemplo}
                className="w-full rounded-lg border border-neutral-bg px-3 py-2 text-sm"
              />

              {hayTexto && (
                <p
                  className={`mt-1.5 flex items-center gap-1 text-xs ${valida ? "text-status-success" : "text-brand-pink"}`}
                >
                  {valida ? <Check size={12} /> : <X size={12} />}
                  {valida
                    ? "Enlace válido"
                    : `Este enlace no parece de ${definicion?.nombre}: debe empezar por https:// y ser de ${definicion?.dominios[0]}.`}
                </p>
              )}
              {!hayTexto && item.visible && (
                <p className="mt-1.5 text-xs text-brand-pink">
                  Falta el enlace: sin él esta red no se mostrará.
                </p>
              )}
            </div>
          );
        })}
      </div>

      {visibles > MAX_RECOMENDADO && (
        <p className="mb-3 rounded-lg bg-brand-yellow-light p-3 text-xs text-brand-blue">
          Tienes {visibles} redes visibles. Con más de {MAX_RECOMENDADO} la página se ve recargada:
          considera ocultar las que menos uses.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={agregar}
          disabled={!quedanRedes}
          className="text-sm text-brand-blue-light hover:underline disabled:opacity-40 disabled:no-underline"
        >
          + Agregar red
        </button>

        {hayCambios && (
          <button
            type="button"
            onClick={guardar}
            disabled={guardando || hayEnlaceInvalido}
            className="rounded-lg bg-brand-pink text-white text-sm px-4 py-2 font-medium hover:opacity-90 disabled:opacity-60"
          >
            {guardando ? "Guardando..." : existe ? "Guardar cambios" : "Guardar"}
          </button>
        )}
      </div>

      {hayCambios && hayEnlaceInvalido && (
        <p className="mt-2 text-xs text-brand-pink">
          Corrige los enlaces marcados en rosa (o desmarca &quot;Mostrar&quot;) para poder guardar.
        </p>
      )}
    </div>
  );
}