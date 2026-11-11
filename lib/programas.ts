// Programas (categorías) que puede contratar un grupo (colegio/empresa).
// Mismos valores que Sesion.programaContenido / ProgresoEstudiante.programa
// en el backend (backend: src/utils/programas.js — mantener en sync).
//
// NUEVO (04/10/2026). Las etiquetas del panel de aula virtual y del de
// exámenes siguen viviendo en sus propios archivos y no se tocaron; este
// archivo evita sumar una copia más.

export type ProgramaGrupo =
  | "estandar"
  | "motorizados"
  | "pesados"
  | "montacargas"
  | "auxiliar-escolar"
  | "transporte-publico";

export const PROGRAMAS_GRUPO: { valor: ProgramaGrupo; etiqueta: string }[] = [
  { valor: "estandar", etiqueta: "Categoría 02 — Livianos" },
  { valor: "motorizados", etiqueta: "Categoría 01 — Motocicletas" },
  { valor: "pesados", etiqueta: "Categoría 03/04 — Pesados" },
  { valor: "montacargas", etiqueta: "Categoría 05 — Montacargas" },
  { valor: "auxiliar-escolar", etiqueta: "Auxiliar de Transporte Escolar" },
  // NUEVO (11/2026): formación complementaria para conductores de transporte
  // público de pasajeros (livianos de ruta, microbuses y autobuses).
  { valor: "transporte-publico", etiqueta: "Conductor de Transporte Público" },
];

// NUEVO (11/2026): programas cuyas estudiantes son personal adulto, aunque el
// grupo sea tipo "colegio" (cédula obligatoria; perfil en vez de cuestionario
// escolar). Espejo de PROGRAMAS_DE_PERSONAL_ADULTO en backend
// (src/utils/programas.js) — mantener en sync.
export const PROGRAMAS_PERSONAL_ADULTO: ProgramaGrupo[] = [
  "auxiliar-escolar",
  "transporte-publico",
];

export function esProgramaPersonalAdulto(programa?: string | null): boolean {
  return PROGRAMAS_PERSONAL_ADULTO.includes(programa as ProgramaGrupo);
}

// Un valor ausente o desconocido se muestra como "estandar" — igual que el
// backend, que trata así a los grupos anteriores a este campo.
export function etiquetaPrograma(programa?: string | null): string {
  return (
    PROGRAMAS_GRUPO.find((p) => p.valor === programa)?.etiqueta ??
    PROGRAMAS_GRUPO[0].etiqueta
  );
}
