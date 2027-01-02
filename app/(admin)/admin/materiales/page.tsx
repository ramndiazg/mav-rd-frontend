"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, FileText, FolderOpen, Search, Trash2, Upload } from "lucide-react";
import RutaProtegida from "@/components/auth/RutaProtegida";
import { useAuth } from "@/contexts/AuthContext";

// Biblioteca privada de materiales y exámenes de la fundadora.
// Solo coordinadora/admin: el backend exige sesión y rol en cada ruta, y
// la descarga se hace con una URL firmada de corta duración, nunca pública.

type Categoria = "materiales" | "examenes" | "otros";

type Material = {
  _id: string;
  nombre: string;
  categoria: Categoria;
  nombreArchivo: string;
  extension: string;
  tamano: number;
  createdAt: string;
};

const ETIQUETAS: Record<Categoria, string> = {
  materiales: "Materiales",
  examenes: "Exámenes",
  otros: "Otros",
};

function formatoTamano(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function BibliotecaMateriales() {
  const { token } = useAuth();
  const [materiales, setMateriales] = useState<Material[]>([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState<"todos" | Categoria>("todos");
  const [nombre, setNombre] = useState("");
  const [categoria, setCategoria] = useState<Categoria>("materiales");
  const [archivo, setArchivo] = useState<File | null>(null);
  const [subiendo, setSubiendo] = useState(false);
  const [mensaje, setMensaje] = useState<{ tipo: "ok" | "error"; texto: string } | null>(null);

  const cargar = useCallback(async () => {
    if (!token) return;
    setCargando(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/materiales-privados`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "No se pudieron cargar los materiales.");
      setMateriales(json.data);
    } catch (e) {
      setMensaje({ tipo: "error", texto: e instanceof Error ? e.message : "Error al cargar." });
    } finally {
      setCargando(false);
    }
  }, [token]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  async function subir(e: React.FormEvent) {
    e.preventDefault();
    if (!archivo || !token) return;
    setSubiendo(true);
    setMensaje(null);
    try {
      const form = new FormData();
      form.append("archivo", archivo);
      form.append("nombre", nombre.trim() || archivo.name.replace(/\.[^.]+$/, ""));
      form.append("categoria", categoria);
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/materiales-privados`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: form,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "No se pudo subir el archivo.");
      setNombre("");
      setArchivo(null);
      setMensaje({ tipo: "ok", texto: "Archivo guardado en tu biblioteca." });
      await cargar();
    } catch (err) {
      setMensaje({ tipo: "error", texto: err instanceof Error ? err.message : "Error al subir." });
    } finally {
      setSubiendo(false);
    }
  }

  async function descargar(material: Material) {
    if (!token) return;
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/materiales-privados/${material._id}/descargar`,
        { headers: { Authorization: `Bearer ${token}` } },
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "No se pudo descargar.");
      window.open(json.data.url, "_blank", "noopener,noreferrer");
    } catch (err) {
      setMensaje({ tipo: "error", texto: err instanceof Error ? err.message : "Error al descargar." });
    }
  }

  async function eliminar(material: Material) {
    if (!token) return;
    if (!window.confirm(`¿Eliminar «${material.nombre}»? Esta acción no se puede deshacer.`)) return;
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/materiales-privados/${material._id}`,
        { method: "DELETE", headers: { Authorization: `Bearer ${token}` } },
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "No se pudo eliminar.");
      setMensaje({ tipo: "ok", texto: "Archivo eliminado." });
      await cargar();
    } catch (err) {
      setMensaje({ tipo: "error", texto: err instanceof Error ? err.message : "Error al eliminar." });
    }
  }

  const visibles = materiales.filter((m) => {
    if (filtro !== "todos" && m.categoria !== filtro) return false;
    return m.nombre.toLowerCase().includes(busqueda.trim().toLowerCase());
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="flex items-center gap-3">
        <FolderOpen className="text-brand-blue" size={28} />
        <div>
          <h1 className="font-display text-2xl font-bold text-brand-blue">Materiales</h1>
          <p className="text-sm text-neutral-text">
            Tu biblioteca privada de materiales y exámenes. Solo tú puedes verla.
          </p>
        </div>
      </div>

      {mensaje && (
        <p
          className={`mt-4 rounded-lg p-3 text-sm ${
            mensaje.tipo === "ok" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
          }`}
        >
          {mensaje.texto}
        </p>
      )}

      <form onSubmit={subir} className="mt-6 rounded-xl border border-neutral-bg bg-white p-5">
        <p className="font-display font-semibold text-brand-blue">Subir un archivo</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Nombre (ej. Examen categoría 02, versión marzo)"
            className="w-full rounded-lg border border-neutral-bg px-3 py-2 text-sm"
          />
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value as Categoria)}
            className="w-full rounded-lg border border-neutral-bg px-3 py-2 text-sm"
          >
            <option value="materiales">Materiales</option>
            <option value="examenes">Exámenes</option>
            <option value="otros">Otros</option>
          </select>
        </div>
        <input
          type="file"
          accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.jpg,.jpeg,.png,.webp"
          onChange={(e) => setArchivo(e.target.files?.[0] ?? null)}
          className="mt-3 block w-full text-sm"
        />
        <p className="mt-1 text-xs text-neutral-text">PDF, Word, Excel, PowerPoint o imagen. Máximo 20 MB.</p>
        <button
          type="submit"
          disabled={!archivo || subiendo}
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-blue/90 disabled:opacity-50"
        >
          <Upload size={16} /> {subiendo ? "Subiendo..." : "Guardar en mi biblioteca"}
        </button>
      </form>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <label className="flex flex-1 items-center gap-2 rounded-lg border border-neutral-bg bg-white px-3 py-2">
          <Search size={16} className="text-neutral-text" />
          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por nombre..."
            className="w-full text-sm outline-none"
          />
        </label>
        {(["todos", "materiales", "examenes", "otros"] as const).map((opcion) => (
          <button
            key={opcion}
            onClick={() => setFiltro(opcion)}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              filtro === opcion
                ? "bg-brand-blue text-white"
                : "border border-neutral-bg bg-white text-neutral-text"
            }`}
          >
            {opcion === "todos" ? "Todos" : ETIQUETAS[opcion]}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3">
        {cargando ? (
          <p className="text-sm text-neutral-text">Cargando tu biblioteca...</p>
        ) : visibles.length === 0 ? (
          <p className="rounded-xl border border-dashed border-neutral-bg bg-white p-6 text-center text-sm text-neutral-text">
            Todavía no hay archivos aquí. Sube el primero con el formulario de arriba.
          </p>
        ) : (
          visibles.map((material) => (
            <div
              key={material._id}
              className="flex items-center gap-4 rounded-xl border border-neutral-bg bg-white p-4"
            >
              <FileText className="shrink-0 text-brand-pink" size={28} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-brand-blue">{material.nombre}</p>
                <p className="text-xs text-neutral-text">
                  {ETIQUETAS[material.categoria]} · {material.extension.toUpperCase()} ·{" "}
                  {formatoTamano(material.tamano)} ·{" "}
                  {new Date(material.createdAt).toLocaleDateString("es-DO")}
                </p>
              </div>
              <button
                onClick={() => descargar(material)}
                className="inline-flex items-center gap-1 rounded-full bg-brand-blue px-4 py-2 text-sm font-semibold text-white hover:bg-brand-blue/90"
              >
                <Download size={15} /> Descargar
              </button>
              <button
                onClick={() => eliminar(material)}
                aria-label={`Eliminar ${material.nombre}`}
                className="rounded-full border border-neutral-bg p-2 text-neutral-text hover:text-red-600"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default function MaterialesPage() {
  return (
    <RutaProtegida rolesPermitidos={["coordinadora", "admin"]}>
      <BibliotecaMateriales />
    </RutaProtegida>
  );
}
