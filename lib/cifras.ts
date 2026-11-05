/*
  Cifras del Home (NUEVO 01/11/2026).

  Se editan en /admin/contenido-pagina → "Inicio" → "Cifras del inicio"
  (bloque `inicio_cifras`, JSON). Si el bloque no existe o está dañado se
  usan los valores por defecto de abajo, tomados de la página anterior
  (mujeresalvolanterd.weebly.com): "Al 2022 ya van más de 50,000 mujeres que
  han aprendido a conducir", "Desde el 2017" y los 21 videos del Kit.

  OJO: los 50,000 pertenecen a la FUNDACIÓN Mujeres al Volante RD, no a la
  escuela Muvo — por eso la etiqueta lo dice. "+50,000" es un mínimo veraz;
  la fundadora puede subirlo cuando tenga una cifra más reciente.
*/

export type Cifra = {
  /** "numero": cuenta de 0 al valor. "texto": se muestra tal cual. */
  modo: "numero" | "texto";
  /** En modo número, dígitos (ej. "50000"). En modo texto, cualquier texto. */
  valor: string;
  prefijo: string;
  etiqueta: string;
};

export const CIFRAS_POR_DEFECTO: Cifra[] = [
  {
    modo: "numero",
    valor: "50000",
    prefijo: "+",
    etiqueta:
      "mujeres han aprendido a conducir con la Fundación Mujeres al Volante RD",
  },
  {
    modo: "texto",
    valor: "Desde 2017",
    prefijo: "",
    etiqueta: "enseñando a conducir, sin fines de lucro",
  },
  {
    modo: "numero",
    valor: "21",
    prefijo: "",
    etiqueta: "videos gratis en el Kit de Preparación",
  },
];

export function parsearCifras(json: string | undefined): Cifra[] | null {
  if (!json) return null;
  try {
    const datos: unknown = JSON.parse(json);
    if (!Array.isArray(datos)) return null;
    const resultado: Cifra[] = [];
    for (const item of datos) {
      if (!item || typeof item !== "object") continue;
      const { modo, valor, prefijo, etiqueta } = item as Record<
        string,
        unknown
      >;
      if (typeof valor !== "string" || !valor.trim()) continue;
      if (typeof etiqueta !== "string" || !etiqueta.trim()) continue;
      const modoFinal = modo === "texto" ? "texto" : "numero";
      // En modo número el valor debe ser un entero válido
      if (modoFinal === "numero" && !/^\d{1,9}$/.test(valor.trim())) continue;
      resultado.push({
        modo: modoFinal,
        valor: valor.trim(),
        prefijo: typeof prefijo === "string" ? prefijo : "",
        etiqueta: etiqueta.trim(),
      });
    }
    return resultado;
  } catch {
    return null;
  }
}

/** Cifras a mostrar: las guardadas, o las de por defecto si no hay nada. */
export function cifrasParaMostrar(json: string | undefined): Cifra[] {
  const guardadas = parsearCifras(json);
  return guardadas && guardadas.length > 0 ? guardadas : CIFRAS_POR_DEFECTO;
}

/** Separador de miles determinista (no depende del ICU del servidor). */
export function formatearMiles(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
