/*
  Contacto y redes sociales (NUEVO 01/11/2026).

  Todo sale de bloques de /api/contenido que la fundadora edita en
  /admin/contenido-pagina → "Contacto y Redes Sociales":

    contacto_redes             json   lista [{ red, url, visible }] — el orden
                                      de la lista es el orden en pantalla
    contacto_whatsapp_numero   texto  ej. "+1 809 555 1234"
    contacto_whatsapp_mensaje  texto  mensaje que llega precargado al chat
    contacto_email             texto  correo público

  Compatibilidad: si todavía no existe `contacto_redes`, se arman las redes
  con las claves antiguas (redes_instagram / redes_facebook / redes_youtube)
  para no perder lo que ya estaba cargado.

  Este archivo es puro (sin React ni fetch) para poder usarse tanto desde
  componentes de servidor como de cliente, y desde el editor del admin.
*/

import type { RedId } from "@/components/ui/IconosRedes";

export type RedSocialId = Exclude<RedId, "whatsapp">;

export type RedConfigurada = {
  red: RedSocialId;
  url: string;
  visible: boolean;
};

export type RedPublica = {
  red: RedSocialId;
  nombre: string;
  url: string;
  /** "@usuario" cuando se puede deducir del enlace, si no el nombre de la red */
  usuario: string;
};

export type ContactoPublico = {
  /** Enlace wa.me ya armado, o null si no hay número válido */
  whatsappHref: string | null;
  email: string | null;
  redes: RedPublica[];
};

export const REDES_DISPONIBLES: {
  id: RedSocialId;
  nombre: string;
  dominios: string[];
  ejemplo: string;
}[] = [
  {
    id: "instagram",
    nombre: "Instagram",
    dominios: ["instagram.com"],
    ejemplo: "https://www.instagram.com/tu_usuario/",
  },
  {
    id: "facebook",
    nombre: "Facebook",
    dominios: ["facebook.com", "fb.com", "fb.me"],
    ejemplo: "https://www.facebook.com/tu_pagina/",
  },
  {
    id: "youtube",
    nombre: "YouTube",
    dominios: ["youtube.com", "youtu.be"],
    ejemplo: "https://www.youtube.com/@tu_canal",
  },
  {
    id: "tiktok",
    nombre: "TikTok",
    dominios: ["tiktok.com"],
    ejemplo: "https://www.tiktok.com/@tu_usuario",
  },
  {
    id: "x",
    nombre: "X (Twitter)",
    dominios: ["x.com", "twitter.com"],
    ejemplo: "https://x.com/tu_usuario",
  },
];

const MENSAJE_WHATSAPP_POR_DEFECTO =
  "Hola, vengo desde la página web de Muvo RD Vial y quiero información sobre los cursos.";

// Correos de prueba que quedaron sembrados en la base (seedContenido.js).
// Nunca deben mostrarse al público.
const CORREOS_DE_PRUEBA = ["testdevelopment"];

/**
 * Devuelve la URL limpia si es https y su dominio pertenece a la red
 * indicada; si no, null. Esto evita que un enlace mal pegado (o uno
 * malicioso, como javascript:) llegue a un <a href> público.
 */
export function urlSeguraDeRed(red: RedSocialId, valor: string): string | null {
  try {
    const url = new URL(valor.trim());
    if (url.protocol !== "https:") return null;
    const definicion = REDES_DISPONIBLES.find((r) => r.id === red);
    if (!definicion) return null;
    const host = url.hostname.toLowerCase();
    const coincide = definicion.dominios.some(
      (d) => host === d || host.endsWith(`.${d}`),
    );
    return coincide ? url.toString() : null;
  } catch {
    return null;
  }
}

/**
 * Deja solo dígitos con código de país (formato que exige wa.me). Un número
 * dominicano de 10 dígitos (809/829/849) se completa con el 1 de país.
 * Devuelve null si no parece un número real.
 */
export function numeroWhatsAppLimpio(valor: string | undefined): string | null {
  if (!valor) return null;
  let digitos = valor.replace(/\D/g, "");
  if (digitos.length === 10) digitos = `1${digitos}`;
  if (digitos.length < 11 || digitos.length > 15) return null;
  return digitos;
}

export function enlaceWhatsApp(
  numero: string | undefined,
  mensaje: string | undefined,
): string | null {
  const limpio = numeroWhatsAppLimpio(numero);
  if (!limpio) return null;
  const texto = (mensaje && mensaje.trim()) || MENSAJE_WHATSAPP_POR_DEFECTO;
  return `https://wa.me/${limpio}?text=${encodeURIComponent(texto)}`;
}

export function correoPublico(valor: string | undefined): string | null {
  if (!valor) return null;
  const correo = valor.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return null;
  const minusculas = correo.toLowerCase();
  if (CORREOS_DE_PRUEBA.some((t) => minusculas.includes(t))) return null;
  return correo;
}

/** "@usuario" si el enlace lo permite; si no, el nombre de la red. */
export function etiquetaUsuario(
  red: RedSocialId,
  url: string,
  nombre: string,
): string {
  try {
    const partes = new URL(url).pathname.split("/").filter(Boolean);
    const primero = partes[0];
    if (!primero) return nombre;

    if (red === "instagram" || red === "tiktok" || red === "x") {
      return `@${primero.replace(/^@/, "")}`;
    }
    if (red === "youtube") {
      return primero.startsWith("@") ? primero : "Canal de YouTube";
    }
    if (red === "facebook") {
      // Enlaces tipo /profile.php o /pages/... no tienen un nombre legible
      return /^(profile\.php|pages|people|share|groups)$/i.test(primero)
        ? nombre
        : primero;
    }
    return nombre;
  } catch {
    return nombre;
  }
}

/** Lee la lista guardada (JSON) con tolerancia a datos mal formados. */
export function parsearRedes(
  json: string | undefined,
): RedConfigurada[] | null {
  if (!json) return null;
  try {
    const datos: unknown = JSON.parse(json);
    if (!Array.isArray(datos)) return null;
    const ids = REDES_DISPONIBLES.map((r) => r.id as string);
    const resultado: RedConfigurada[] = [];
    for (const item of datos) {
      if (!item || typeof item !== "object") continue;
      const { red, url, visible } = item as Record<string, unknown>;
      if (typeof red !== "string" || !ids.includes(red)) continue;
      resultado.push({
        red: red as RedSocialId,
        url: typeof url === "string" ? url : "",
        visible: visible !== false,
      });
    }
    return resultado;
  } catch {
    return null;
  }
}

/** Redes a mostrar si todavía no existe el bloque `contacto_redes`. */
function redesDesdeClavesAntiguas(
  mapa: Record<string, string>,
): RedConfigurada[] {
  const antiguas: [RedSocialId, string][] = [
    ["instagram", "redes_instagram"],
    ["facebook", "redes_facebook"],
    ["youtube", "redes_youtube"],
  ];
  return antiguas
    .filter(([, clave]) => !!mapa[clave])
    .map(([red, clave]) => ({ red, url: mapa[clave], visible: true }));
}

/** Redes configuradas tal cual las ve el admin (sin filtrar por visibles). */
export function redesParaEditar(
  mapa: Record<string, string>,
): RedConfigurada[] {
  return parsearRedes(mapa.contacto_redes) ?? redesDesdeClavesAntiguas(mapa);
}

/** Arma lo que se muestra al público a partir del mapa clave → valor. */
export function armarContacto(mapa: Record<string, string>): ContactoPublico {
  const redes: RedPublica[] = [];
  for (const cfg of redesParaEditar(mapa)) {
    if (!cfg.visible) continue;
    const url = urlSeguraDeRed(cfg.red, cfg.url);
    if (!url) continue;
    const nombre =
      REDES_DISPONIBLES.find((r) => r.id === cfg.red)?.nombre ?? cfg.red;
    redes.push({
      red: cfg.red,
      nombre,
      url,
      usuario: etiquetaUsuario(cfg.red, url, nombre),
    });
  }

  return {
    whatsappHref: enlaceWhatsApp(
      mapa.contacto_whatsapp_numero,
      mapa.contacto_whatsapp_mensaje,
    ),
    email: correoPublico(mapa.contacto_email),
    redes,
  };
}

/**
 * Lee /api/contenido para el layout (pie de página y botón de WhatsApp).
 * Se cachea 5 minutos: aparece en TODAS las páginas y no debe frenarlas.
 * Si el servidor falla o tarda, simplemente no se muestra contacto.
 */
export async function obtenerContactoPublico(): Promise<ContactoPublico> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contenido`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(5000),
    });
    const json = await res.json();
    if (!json.success) return armarContacto({});
    const mapa: Record<string, string> = {};
    for (const b of json.data as { clave: string; valor: string }[]) {
      mapa[b.clave] = b.valor;
    }
    return armarContacto(mapa);
  } catch {
    return armarContacto({});
  }
}
