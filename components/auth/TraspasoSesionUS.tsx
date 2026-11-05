"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { esCuentaUSEnRD, traspasarASesionUS } from "@/lib/us/traspaso";

// NUEVO (04/11/2026): si el AuthContext de RD carga una cuenta del curso de
// EE. UU. (porque entró por el "Iniciar sesión" del Home, o porque le quedó un
// token de RD de antes), su sesión se traslada a la de EE. UU. y se le lleva al
// curso. Ver lib/us/traspaso.ts. No dibuja nada.
//
// Destino:
//  - /login?redirect=/us/...  → ese redirect (solo rutas internas de /us).
//  - estando ya en /us/...    → la misma pantalla, recargada (ahora con sesión).
//  - cualquier otra pantalla  → /us/dashboard.
export default function TraspasoSesionUS() {
  const { usuario, cargando } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    if (cargando || !esCuentaUSEnRD(usuario)) return;

    const buscar = window.location.search;
    let destino = "/us/dashboard";
    if (pathname === "/login") {
      destino = new URLSearchParams(buscar).get("redirect") || destino;
    } else if (pathname === "/us" || pathname.startsWith("/us/")) {
      destino = `${pathname}${buscar}`;
    }
    traspasarASesionUS(destino);
  }, [cargando, usuario, pathname]);

  return null;
}