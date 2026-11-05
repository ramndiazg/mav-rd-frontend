import { guardarTokenUS } from "@/lib/us/api";
import { siguienteSegura } from "@/lib/us/rutas";

// NUEVO (04/11/2026): traspaso de sesión RD → EE. UU.
//
// PROBLEMA QUE RESUELVE: el login de RD (/api/auth/login) acepta cualquier
// cuenta, también las del curso Driver Prep USA (pais "US"). Una estudiante de
// EE. UU. que entraba por el "Iniciar sesión" del Home quedaba con un token de
// RD (localStorage["token"]), caía en el panel de RD ("Todavía no te has
// inscrito") y el curso de EE. UU. no la reconocía, porque allí la sesión vive
// en localStorage["us_token"]. Nada se perdía: entraba por la puerta equivocada.
//
// SOLUCIÓN: el token que emite RD y el de EE. UU. son idénticos ({ id } firmado
// con el mismo secreto), así que basta con MOVER el token de una clave a la
// otra. Las dos sesiones siguen separadas (una cuenta de EE. UU. nunca queda
// con sesión de RD) y la usuaria no tiene que escribir su contraseña otra vez.

const CLAVE_TOKEN_RD = "token";
const CLAVE_INTENTO = "us_traspaso_token"; // sessionStorage: freno anti-bucle

type UsuarioMinimo = { pais?: string | null; rol?: string } | null | undefined;

// ¿Esta cuenta (cargada por el AuthContext de RD) es del curso de EE. UU.?
export function esCuentaUSEnRD(usuario: UsuarioMinimo): boolean {
  return !!usuario && usuario.pais === "US" && usuario.rol === "estudiante";
}

/**
 * Mueve la sesión de RD a la de EE. UU. y navega (navegación completa, para
 * que ambos contextos relean localStorage desde cero).
 * - `destino` se valida con siguienteSegura: solo rutas internas de /us.
 * - Devuelve false si no hizo nada (sin token, o ya se intentó con este token).
 */
export function traspasarASesionUS(destino?: string | null): boolean {
  if (typeof window === "undefined") return false;
  try {
    const token = window.localStorage.getItem(CLAVE_TOKEN_RD);
    if (!token) return false;

    // Freno anti-bucle: si el almacenamiento está bloqueado y el token de RD
    // no se pudiera borrar, no se repite la redirección una y otra vez.
    if (window.sessionStorage.getItem(CLAVE_INTENTO) === token) return false;
    window.sessionStorage.setItem(CLAVE_INTENTO, token);

    guardarTokenUS(token);
    window.localStorage.removeItem(CLAVE_TOKEN_RD);
    window.location.replace(siguienteSegura(destino));
    return true;
  } catch {
    return false;
  }
}
