"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { rutaInicioPorRol, redirectValidoParaRol } from "@/lib/rutasPorRol";
import { esCuentaUSEnRD } from "@/lib/us/traspaso";

function LoginContenido() {
  const { login, usuario } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  // NUEVO (13/09/2026): ?redirect= viene de RutaProtegida cuando alguien
  // sin sesión intenta entrar a una ruta protegida (ej. /inscripcion
  // ?programa=motorizados desde las tarjetas de categoría del home).
  // Solo se respeta para estudiante — coordinadora/admin/conductor siguen
  // yendo a su panel de siempre, porque un redirect pensado para
  // estudiante no tendría sentido ahí. Se valida que empiece con "/" para
  // no abrir un redirect a un dominio externo.
  const redirectParam = searchParams.get("redirect");
  const redirectSeguro =
    redirectParam && redirectParam.startsWith("/") ? redirectParam : null;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  // CORREGIDO (13/09/2026): antes se navegaba (router.push) justo dentro
  // de manejarSubmit, en el mismo instante en que login() acababa de
  // llamar a setUsuario. Como esa actualización de contexto es
  // asíncrona, había una carrera: la navegación a /dashboard podía
  // completarse antes de que el nuevo valor de `usuario` quedara
  // confirmado, así que RutaProtegida (que lee ese mismo contexto)
  // llegaba a ver `usuario: null` por un instante y rebotaba de vuelta a
  // /login — el navbar sí mostraba el nombre (se actualiza un poco
  // después), pero la página se quedaba en el formulario. Ahora la
  // navegación reacciona al `usuario` ya confirmado del contexto, no al
  // resultado inmediato de login().
  useEffect(() => {
    if (!usuario) return;
    // NUEVO (04/11/2026): una cuenta del curso de EE. UU. NO va al panel de RD.
    // <TraspasoSesionUS /> (en el layout) la pasa a su sesión y la lleva a /us.
    if (esCuentaUSEnRD(usuario)) return;
    // El redirect solo se respeta si ESTE rol puede abrir esa ruta; si no,
    // a su pantalla de inicio. Así un ?redirect=/panel viejo no manda a una
    // estudiante a /panel (que la rebotaría otra vez a /login en bucle).
    const destino =
      redirectValidoParaRol(redirectSeguro, usuario.rol) ||
      rutaInicioPorRol(usuario.rol);
    router.replace(destino);
  }, [usuario, redirectSeguro, router]);

  async function manejarSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setEnviando(true);

    const resultado = await login(email, password);

    setEnviando(false);

    if (!resultado.ok) {
      setError(resultado.error || "No se pudo iniciar sesion.");
    }
    // Si resultado.ok es true, no hace falta hacer nada más aquí: el
    // useEffect de arriba se dispara solo en cuanto `usuario` (contexto)
    // se actualice, y navega desde ahí.
  }

  return (
    <main className="bg-neutral-bg min-h-screen flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-sm bg-white rounded-xl p-8">
        <h1 className="font-display text-2xl font-bold text-brand-blue mb-1 text-center">
          Iniciar sesion
        </h1>
        <p className="text-sm text-neutral-text text-center mb-8">
          Ingresa con tu correo y contrasena.
        </p>

        <form onSubmit={manejarSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm text-neutral-text mb-1">
              Correo
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-neutral-bg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm text-neutral-text">
                Contrasena
              </label>
              <Link
                href="/olvide-password"
                className="text-xs text-brand-blue-light hover:underline"
              >
                ¿Olvidaste tu contraseña?
              </Link>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-neutral-bg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
            />
          </div>

          {error && <p className="text-sm text-brand-pink">{error}</p>}

          <button
            type="submit"
            disabled={enviando}
            className="mt-2 bg-brand-pink text-white py-2.5 rounded-full font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {enviando ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p className="text-sm text-neutral-text text-center mt-6">
          No tienes cuenta?{" "}
          <Link
            href={
              redirectSeguro
                ? `/registro?redirect=${encodeURIComponent(redirectSeguro)}`
                : "/registro"
            }
            className="text-brand-pink underline"
          >
            Registrate
          </Link>
        </p>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginContenido />
    </Suspense>
  );
}