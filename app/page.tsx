import Image from "next/image";
import BannerCursoUS from "@/components/us/BannerCursoUS";
import Link from "next/link";
import Reveal from "@/components/home/Reveal";
import Typewriter from "@/components/home/Typewriter";
import CarreteraConCarro from "@/components/home/CarreteraConCarro";
import CifrasInicio from "@/components/home/CifrasInicio";
import ConectaInicio from "@/components/home/ConectaInicio";
import { cifrasParaMostrar } from "@/lib/cifras";
import { armarContacto } from "@/lib/contacto";
import {
  ArrowRight,
  Eye,
  Brain,
  ShieldCheck,
  Gauge,
  AlertTriangle,
  Users,
  Car,
  Building2,
  Flag,
} from "lucide-react";

type BloqueContenido = { clave: string; valor: string };

async function obtenerContenidoInicio() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contenido`, {
      cache: "no-store",
      // NUEVO (01/11/2026): tope de espera. Antes solo la tarjeta de EE. UU.
      // tenía timeout, así que un backend lento (arranque en frío) dejaba
      // toda la portada esperando. Si se pasa, se usan los textos de respaldo.
      signal: AbortSignal.timeout(8000),
    });
    const json = await res.json();
    if (!json.success) return {};

    const mapa: Record<string, string> = {};
    json.data.forEach((b: BloqueContenido) => {
      mapa[b.clave] = b.valor;
    });
    return mapa;
  } catch {
    return {};
  }
}

const sesiones = [
  {
    numero: "01",
    titulo: "Bienvenida y Cultura Vial",
    detalle:
      "Por qué manejar es una responsabilidad con la vida de todos — valores, cultura vial y el factor humano detrás del volante.",
  },
  {
    numero: "02",
    titulo: "Marco Legal y Señalización",
    detalle:
      "La Ley 63-17, las señales de tránsito y los límites que existen para protegerte, no para limitarte.",
  },
  {
    numero: "03",
    titulo: "El Vehículo: Mecánica y Seguridad",
    detalle:
      "Cómo funciona tu vehículo por dentro, sus sistemas de seguridad, y cómo mantenerlo en condiciones seguras.",
  },
  {
    numero: "04",
    titulo: "Técnicas de Conducción",
    detalle:
      "Maniobras, conducción defensiva y cómo reaccionar ante condiciones adversas o emergencias en la vía.",
  },
];

const categorias = [
  {
    valor: "estandar",
    etiqueta: "Categoría 02 — Teoría + práctica",
    nombre: "Vehículos Livianos",
    detalle:
      "El curso completo de Muvo: teoría, práctica de manejo con instructor y diploma. Para quienes manejan un vehiculo por primera vez.",
    imagen: "/inscripcion/teoria-1.jpg",
    href: "#curso-estandar",
    cta: "Ver este curso",
  },
  {
    valor: "motorizados",
    etiqueta: "Categoría 01 — Solo teoría",
    nombre: "Motocicletas",
    detalle:
      "La teoría completa de la Ley 63-17 para conductores de motocicleta, en 4 sesiones con exámenes y diploma.",
    imagen: "/inscripcion/teoria-2.jpg",
    href: "/inscripcion?programa=motorizados",
    cta: "Empezar este curso",
  },
  {
    valor: "pesados",
    etiqueta: "Categoría 03/04 — Solo teoría",
    nombre: "Vehículos Pesados",
    detalle:
      "Para conductores de camiones y trailers — la misma teoría que exige el INTRANT, en 4 sesiones con exámenes y diploma.",
    imagen: "/inscripcion/teoria-3.jpg",
    href: "/inscripcion?programa=pesados",
    cta: "Empezar este curso",
  },
  {
    valor: "montacargas",
    etiqueta: "Categoría 05 — Solo teoría",
    nombre: "Montacargas",
    detalle:
      "Para operadores de montacargas — la teoría completa que exige el INTRANT, en 4 sesiones con exámenes y diploma.",
    imagen: "/inscripcion/teoria-4.jpg",
    href: "/inscripcion?programa=montacargas",
    cta: "Empezar este curso",
  },
  // NUEVO (10/2026): Auxiliar de Transporte Escolar. No es categoría de
  // licencia sino formación complementaria — por eso la etiqueta y el
  // texto NO dicen "exige el INTRANT". Esta tarjeta solo se muestra si el
  // curso tiene un plan activo (ver `categoriasVisibles` en Home).
  {
    valor: "auxiliar-escolar",
    etiqueta: "Formación complementaria — Solo teoría",
    nombre: "Auxiliar de Transporte Escolar",
    detalle:
      "Para quienes acompañan y cuidan a los niños en el autobús escolar — formación alineada con el Decreto 257-20 y la NT-003-2022, en 4 sesiones con exámenes y diploma.",
    imagen: "/inscripcion/teoria-5.jpg",
    href: "/inscripcion?programa=auxiliar-escolar",
    cta: "Empezar este curso",
  },
  // NUEVO (11/2026): Conductor de Transporte Público. Formación complementaria
  // (no es certificación oficial). Solo se muestra con plan activo. Usa la
  // imagen public/inscripcion/Curso de Transporte Público en Santo Domingo.png
  // (banner 1983x793, mismo formato que los demás: logo y texto a la izquierda).
  {
    valor: "transporte-publico",
    etiqueta: "Formación complementaria — Solo teoría",
    nombre: "Conductor de Transporte Público",
    detalle:
      "Para conductores de carros de ruta, microbuses y autobuses — respeto al pasajero, cumplimiento de la ley y buenas prácticas, en 4 sesiones con exámenes y diploma.",
    imagen: "/inscripcion/Curso de Transporte Público en Santo Domingo.png",
    href: "/inscripcion?programa=transporte-publico",
    cta: "Empezar este curso",
  },
];

// NUEVO (17/09/2026): los 5 pilares del manejo preventivo/defensivo, tal
// como los usa la fundadora en su material de difusión (volante propio) —
// se llevan al home para explicar "por qué Muvo" antes de que la persona
// llegue a comparar planes.
const pilaresPreventivos = [
  { titulo: "Observa", detalle: "Tu entorno, siempre.", icono: Eye },
  { titulo: "Anticipa", detalle: "Los riesgos antes de que ocurran.", icono: Brain },
  {
    titulo: "Mantén distancia",
    detalle: "El espacio que te da tiempo de reaccionar.",
    icono: ShieldCheck,
  },
  {
    titulo: "Controla la velocidad",
    detalle: "Ajustada a la vía, no al reloj.",
    icono: Gauge,
  },
  {
    titulo: "Prepárate",
    detalle: "Para lo inesperado, sin pánico.",
    icono: AlertTriangle,
  },
];

// NUEVO (17/09/2026): misma fuente que pilaresPreventivos — el porqué
// detrás del curso, no solo el qué.
const impacto = [
  { texto: "Conducción responsable", icono: ShieldCheck },
  { texto: "Familias más seguras", icono: Users },
  { texto: "Menos accidentes", icono: Car },
  { texto: "Comunidades más seguras", icono: Building2 },
  { texto: "Un mejor país", icono: Flag },
];

const testimonios = [
  {
    nombre: "Rosa M.",
    texto:
      "Tenía 40 años y nunca me había subido a un volante sola. Aquí entendí que el miedo no era mío, era de nunca haber tenido quién me explicara con paciencia.",
  },
  {
    nombre: "Yolanda P.",
    texto:
      "Las clases son dinamicas, a nuestro ritmo. Eso cambió todo — pude preguntar lo que en otro lado me daba pena preguntar.",
  },
];

type Plan = {
  codigo: string;
  programa:
  | "estandar"
  | "motorizados"
  | "pesados"
  | "montacargas"
  | "auxiliar-escolar"
  | "transporte-publico";
  nombre: string;
  precio: number;
  fraseDestacada: string;
  orden: number;
};

// Se pide en cada visita (no se cachea): el precio puede cambiar sin que
// haya un nuevo despliegue del frontend, ya que vive en la base de datos.
async function obtenerPlanes(programa: string = "estandar"): Promise<Plan[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/planes?programa=${programa}`,
      { cache: "no-store", signal: AbortSignal.timeout(8000) },
    );
    const json = await res.json();
    return json.success ? json.data : [];
  } catch {
    return [];
  }
}

// NUEVO (24/10/2026): curso Driver Prep USA (para hispanos en EE. UU.). Su
// tarjeta solo aparece si GET /api/us/config responde `activo: true`; apagar
// el curso (panel → Pagos EE. UU. → Configuración) la oculta al instante. Si
// el servidor no responde a tiempo o falla, la tarjeta simplemente no se
// muestra: nunca debe romper ni demorar de más el resto del Home.
async function obtenerCursoUS(): Promise<{ activo: boolean; precioCentavos: number | null }> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/us/config`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    const json = await res.json();
    if (!json.success || !json.data?.activo) return { activo: false, precioCentavos: null };
    return {
      activo: true,
      precioCentavos: Number.isInteger(json.data.precioCentavos) ? json.data.precioCentavos : null,
    };
  } catch {
    return { activo: false, precioCentavos: null };
  }
}

export default async function Home() {
  const [
    planes,
    planesMotorizados,
    planesPesados,
    planesMontacargas,
    planesAuxiliarEscolar,
    planesTransportePublico,
    contenido,
    cursoUS,
  ] = await Promise.all([
    obtenerPlanes("estandar"),
    obtenerPlanes("motorizados"),
    obtenerPlanes("pesados"),
    obtenerPlanes("montacargas"),
    obtenerPlanes("auxiliar-escolar"),
    obtenerPlanes("transporte-publico"),
    obtenerContenidoInicio(),
    obtenerCursoUS(),
  ]);

  // Un solo arreglo para pintar las tarjetas de Motorizados/Pesados/
  // Montacargas/Auxiliar Escolar con el mismo map — cada plan ya trae su
  // propio `programa`, así el link "Ver detalles del plan" no necesita
  // distinguirlos a mano.
  const planesOtrosProgramas = [
    ...planesMotorizados,
    ...planesPesados,
    ...planesMontacargas,
    ...planesAuxiliarEscolar,
    ...planesTransportePublico,
  ];

  // NUEVO (10/2026): el curso de Auxiliar Escolar se ofrece solo si tiene un
  // plan ACTIVO (GET /planes devuelve únicamente los activos). Mientras el
  // plan esté inactivo —o no exista— su tarjeta no aparece: así se puede
  // sembrar y probar en producción sin que el público lo vea, y lanzarlo es
  // activar el plan desde /admin/planes.
  // NUEVO (24/10/2026): tarjeta de Driver Prep USA. Va al final y solo si el
  // curso está activo; lleva a /us, que tiene su propia página, idioma y pago.
  // ACTUALIZADO (28/10/2026): usa la imagen public/inscripcion/Curso de Conductores en Estados Unidos.jpg
  // (BannerCursoUS dibuja un banner de reserva si el archivo no carga).
  const precioUS =
    cursoUS.precioCentavos !== null
      ? ` Pago único: ${(cursoUS.precioCentavos / 100).toLocaleString("en-US", { style: "currency", currency: "USD" })}.`
      : "";
  const tarjetaUS = {
    valor: "driver-prep-usa",
    etiqueta: "Para hispanos en EE. UU. — Solo teoría",
    nombre: "Driver Prep USA",
    detalle: `Prepárate para el examen de conocimientos de tu licencia de manejo en Nueva York, Nueva Jersey, Florida y Massachusetts. Curso en español con glosario en inglés. Formación complementaria, no oficial.${precioUS}`,
    imagen: "/inscripcion/Curso de Conductores en Estados Unidos.jpg",
    href: "/us",
    cta: "Ver el curso",
  };

  const categoriasVisibles = [
    ...categorias.filter(
      (c) =>
        (c.valor !== "auxiliar-escolar" || planesAuxiliarEscolar.length > 0) &&
        (c.valor !== "transporte-publico" || planesTransportePublico.length > 0),
    ),
    ...(cursoUS.activo ? [tarjetaUS] : []),
  ];

  const heroTitulo =
    contenido.inicio_hero_titulo ||
    "Todos merecen la oportunidad de aprender a manejar con confianza.";

  const heroTexto =
    contenido.inicio_hero_texto ||
    "Muvo RD Vial es una escuela dominicana de formación vial que enseña a mujeres y jóvenes a conducir con confianza, desde la teoría hasta el examen del INTRANT — presencial, en grupo, y sin prisa.";

  const desdeTexto =
    contenido.inicio_desde_texto ||
    "Fundada por María Díaz en Santo Domingo, con una idea simple: nadie debería quedarse sin aprender a manejar por falta de un espacio seguro y accesible para hacerlo.";

  // NUEVO (01/11/2026): cifras (editables en el admin, con respaldo real de la
  // página anterior) y contacto/redes. Ambos salen del mismo /contenido que
  // ya se pidió arriba — sin fetch extra.
  const cifras = cifrasParaMostrar(contenido.inicio_cifras);
  const contacto = armarContacto(contenido);

  return (
    <>
      {/* Hero
          ACTUALIZADO (01/11/2026):
          - El botón principal estaba azul sobre un fondo azul (casi
            invisible): ahora es amarillo, el color de acción de la marca.
          - Entrada escalonada al cargar, formas suaves que flotan de fondo y
            una frase que se escribe sola. El H1 sigue siendo texto fijo (lo
            edita el admin): importa para SEO y lectores de pantalla.
          - Logo más pequeño en móvil para que el título no quede aplastado. */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue to-brand-blue-light text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <span className="flota-1 absolute -left-16 top-10 h-56 w-56 rounded-full bg-brand-pink/25 blur-3xl" />
          <span className="flota-2 absolute right-[8%] -top-12 h-64 w-64 rounded-full bg-brand-yellow/15 blur-3xl" />
          <span className="flota-3 absolute -bottom-16 left-[35%] h-60 w-60 rounded-full bg-white/10 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:py-24 lg:grid-cols-2 lg:items-center">
          <div>
            {/* NUEVO (17/09/2026): tagline fija de marca, tomada del
                volante de la fundadora — no viene de /admin/contenido-pagina
                a propósito, es identidad, no copy editable por campaña. */}
            <div
              className="hero-entra mb-5"
              style={{ "--hero-delay": "0ms" } as React.CSSProperties}
            >
              <p className="font-display text-lg font-semibold text-brand-yellow sm:text-xl">
                Conduce con inteligencia, protege vidas
              </p>
            </div>

            <div
              className="hero-entra flex flex-col items-start gap-4 sm:flex-row sm:items-center"
              style={{ "--hero-delay": "120ms" } as React.CSSProperties}
            >
              <Image
                src="/logo-mav-rd.png"
                alt="Muvo RD Vial"
                width={88}
                height={88}
                priority
                className="h-16 w-16 shrink-0 sm:h-[88px] sm:w-[88px]"
              />
              <h1 className="font-display text-3xl font-bold leading-tight sm:text-5xl">
                {heroTitulo}
              </h1>
            </div>

            <p
              className="hero-entra mt-5 max-w-lg text-white/85"
              style={{ "--hero-delay": "240ms" } as React.CSSProperties}
            >
              {heroTexto}
            </p>

            <p
              className="hero-entra mt-4 min-h-[1.75rem] font-display text-lg font-semibold text-white sm:text-xl"
              style={{ "--hero-delay": "340ms" } as React.CSSProperties}
            >
              Aquí aprendes a manejar con{" "}
              <Typewriter
                className="text-brand-yellow"
                palabras={["confianza", "paciencia", "seguridad", "tranquilidad"]}
              />
            </p>

            <div
              className="hero-entra mt-8 flex flex-wrap gap-3"
              style={{ "--hero-delay": "440ms" } as React.CSSProperties}
            >
              <Link
                href="/registro"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-yellow px-6 py-3 text-sm font-semibold text-brand-blue shadow-lg shadow-black/15 transition duration-300 hover:-translate-y-0.5 hover:bg-brand-yellow/90 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-auto"
              >
                Crear cuenta gratis
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
              <Link
                href="/kit-preparacion"
                className="w-full rounded-full border border-white/40 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
              >
                Ver kit de preparación
              </Link>
            </div>
          </div>

          <div
            className="hero-entra rounded-2xl bg-white/10 p-6 backdrop-blur-sm sm:p-8"
            style={{ "--hero-delay": "300ms" } as React.CSSProperties}
          >
            <p className="font-display text-sm font-semibold uppercase tracking-wide text-brand-pink-light">
              Así empezamos
            </p>
            <p className="mt-3 text-lg leading-relaxed text-white">
              {desdeTexto}
            </p>
          </div>
        </div>
      </section>

      {/* NUEVO (01/11/2026): el carrito de la marca cruza la carretera una
          vez, y debajo van las cifras reales de la fundación. */}
      <CarreteraConCarro />

      <CifrasInicio cifras={cifras} />

      <div className="road-divider" />

      {/* NUEVO (17/09/2026): "por qué Muvo", antes de pedirle a nadie que
          compare planes — inspirada en el volante de la fundadora. Único
          bloque de fondo sólido/borde grueso de la página, a propósito:
          es la sección que debe destacarse del resto. */}
      <section className="border-y-8 border-brand-yellow bg-brand-blue py-16 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold">
              Manejo preventivo, manejo defensivo
            </h2>
            <p className="mt-3 text-white/80">
              No enseñamos solo a manejar un vehículo — enseñamos a leer la
              vía antes de que pase algo. Esa es la diferencia que buscamos
              en cada sesión.
            </p>
          </Reveal>

          {/* ACTUALIZADO (01/11/2026): 2 columnas en móvil (antes 5 íconos
              apilados en una sola) y 3 en tablet, para no dejar uno huérfano.
              Los íconos "saltan" uno tras otro al entrar en pantalla. */}
          <Reveal className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {pilaresPreventivos.map((pilar, indice) => {
              const Icono = pilar.icono;
              const fondoIcono =
                indice % 2 === 0
                  ? "bg-brand-yellow text-brand-blue"
                  : "bg-white text-brand-blue";
              return (
                <div
                  key={pilar.titulo}
                  className="group flex flex-col items-center text-center max-sm:last:col-span-2 sm:items-start sm:text-left"
                >
                  <div
                    className={`pop-hijo flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none ${fondoIcono}`}
                    style={{ "--pop-delay": `${150 + indice * 130}ms` } as React.CSSProperties}
                  >
                    <Icono size={26} />
                  </div>
                  <p className="mt-4 font-display text-base font-semibold">
                    {pilar.titulo}
                  </p>
                  <p className="mt-1 text-sm text-white/70">{pilar.detalle}</p>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      <div className="road-divider" />

      {/* Testimonios — MOVIDO (17/09/2026) desde el final de la página.
          Prueba social antes de que la persona llegue a comparar planes,
          no después. Versión corta aquí; la lista completa sigue en
          /testimonios. */}
      {/* overflow-x-clip: los testimonios entran deslizándose desde los lados;
          sin esto empezaban fuera de pantalla y creaban scroll horizontal. */}
      <section className="overflow-x-clip bg-brand-blue-light/10">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-brand-blue">
              Lo que dicen quienes ya se sentaron al volante
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {testimonios.map((testimonio, i) => (
              <Reveal
                key={testimonio.nombre}
                retraso={i * 150}
                desde={i % 2 === 0 ? "izquierda" : "derecha"}
                className="h-full"
              >
                <blockquote className="h-full rounded-xl border-2 border-brand-pink bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <p className="text-neutral-text/85">“{testimonio.texto}”</p>
                  <footer className="mt-4 font-display text-sm font-semibold text-brand-blue">
                    — {testimonio.nombre}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <Link
              href="/testimonios"
              className="group inline-flex items-center gap-1 text-sm font-semibold text-brand-blue hover:underline"
            >
              Ver todos los testimonios
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </Reveal>
        </div>
      </section>

      <div className="road-divider" />

      {/* ACTUALIZADO (01/11/2026): rejilla de 2 columnas desde sm y 3 desde lg
          (antes 3 columnas desde 640px dejaba tarjetas muy angostas). */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-brand-blue">
            ¿Qué licencia de conducir necesitas?
          </h2>
          <p className="mt-3 text-neutral-text/80">
            Elige tu categoría. Cada curso tiene su propio contenido, exámenes
            y diploma — ajustado a lo que en verdad vas a manejar.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categoriasVisibles.map((categoria, i) => (
            <Reveal key={categoria.valor} retraso={(i % 3) * 120} className="h-full">
              <div className="group h-full overflow-hidden rounded-xl border border-brand-blue/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                {categoria.valor === "driver-prep-usa" ? (
                  <BannerCursoUS src={categoria.imagen} alt={categoria.nombre} />
                ) : (
                  <div className="relative h-40 w-full overflow-hidden">
                    <Image
                      src={categoria.imagen}
                      alt={categoria.nombre}
                      fill
                      sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                      // ACTUALIZADO (27/09/2026): object-left en vez del
                      // object-cover centrado por defecto — el logo y el
                      // texto de estos banners están pegados al borde
                      // izquierdo del diseño, así que un recorte centrado se
                      // los comía. Anclando a la izquierda, lo que se recorta
                      // siempre es el margen "seguro" de la derecha.
                      // 01/11/2026: zoom suave al pasar el mouse.
                      className="object-cover object-left transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                )}
                <div className="p-6">
                  <p className="font-display text-xs font-semibold uppercase tracking-wide text-brand-pink">
                    {categoria.etiqueta}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-brand-blue">
                    {categoria.nombre}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-text/75">
                    {categoria.detalle}
                  </p>
                  <Link
                    href={categoria.href}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-blue/90"
                  >
                    {categoria.cta}
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="road-divider" />

      {/* Las sesiones del curso — sí es una secuencia real, por eso se numera */}
      <section id="curso-estandar" className="mx-auto max-w-6xl px-4 py-16">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-brand-blue">
            Un curso completo, en sesiones, en orden.
          </h2>
          <p className="mt-3 text-neutral-text/80"></p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sesiones.map((sesion, i) => (
            <Reveal key={sesion.numero} retraso={i * 120} className="h-full">
              <div className="h-full overflow-hidden rounded-xl border border-brand-blue/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                {/* Franja tipo señal de tránsito — amarillo de advertencia
                    con el borde inferior en "mamey", el naranja que se usa
                    en las señales de precaución/trabajo en la vía. */}
                <div className="border-b-4 border-brand-mamey bg-brand-yellow px-6 py-3">
                  <span className="font-display text-2xl font-bold text-brand-blue">
                    {sesion.numero}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-brand-blue">
                    {sesion.titulo}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-text/75">
                    {sesion.detalle}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="road-divider" />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-brand-blue">
            Sal manejando con confianza. Tú eliges cómo llegar ahí.
          </h2>
          <p className="mt-3 text-neutral-text/80">
            La teoría más completa y detallada, los mejores instructores
            certificados — hacemos la diferencia con nuestra atención
            personalizada en la práctica de manejo. Elige el plan que se ajuste
            a tu ritmo y presupuesto.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {planes.map((plan, i) => {
            const destacado = plan.codigo === "vip";

            return (
              <Reveal key={plan.codigo} retraso={i * 120} className="h-full">
                <div
                  className={`group h-full rounded-xl border-2 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${destacado ? "border-brand-pink" : "border-brand-blue/10"
                    }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold text-brand-blue">
                      {plan.nombre}
                    </h3>
                    {destacado && (
                      <span className="shrink-0 rounded-full bg-brand-yellow px-3 py-1 text-xs font-semibold text-brand-blue">
                        Más completo
                      </span>
                    )}
                  </div>

                  {/* CORREGIDO (17/09/2026): antes se mostraba el precio aquí
                      mismo — se quita a propósito: mostrarlo tan temprano, antes
                      de que la persona conozca el plan, no es lo mejor. El
                      precio real se ve en /inscripcion al elegir el plan. */}
                  <p className="mt-3 text-base font-medium text-neutral-text/80">
                    {plan.fraseDestacada}
                  </p>

                  <Link
                    href={`/inscripcion?programa=estandar&plan=${plan.codigo}`}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-blue/90"
                  >
                    Ver detalles del plan
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>

        {planesOtrosProgramas.length > 0 && (
          <div className="mt-10 border-t border-brand-blue/10 pt-10">
            <Reveal>
              <p className="font-display text-sm font-semibold uppercase tracking-wide text-brand-pink">
                ¿Moto, vehículo pesado, montacargas o auxiliar de transporte escolar? También tenemos tu curso
              </p>
            </Reveal>

            <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {planesOtrosProgramas.map((plan, i) => (
                <Reveal
                  key={`${plan.programa}-${plan.codigo}`}
                  retraso={(i % 3) * 120}
                  className="h-full"
                >
                  <div className="group h-full rounded-xl border-2 border-brand-blue/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                    <h3 className="font-display text-2xl font-bold text-brand-blue">
                      {plan.nombre}
                    </h3>

                    <p className="mt-3 text-base font-medium text-neutral-text/80">
                      {plan.fraseDestacada}
                    </p>

                    <Link
                      href={`/inscripcion?programa=${plan.programa}&plan=${plan.codigo}`}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-blue/90"
                    >
                      Ver detalles del plan
                      <ArrowRight
                        size={14}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                      />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </section>

      <div className="road-divider" />

      {/* Libros de la fundadora */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <p className="font-display text-sm font-semibold uppercase tracking-wide text-brand-pink">
            Escritos por nuestra fundadora
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-brand-blue sm:text-4xl">
            Libros de María Díaz
          </h2>
          <p className="mt-3 max-w-2xl text-neutral-text/80">
            De la misma autora: su guía de seguridad vial y, nuevo, su
            devocional de 365 días para descubrir tu propósito, fortalecer tu
            fe y transformar tu vida.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="grid h-full gap-6 rounded-2xl border-2 border-brand-pink bg-white p-6 shadow-sm sm:grid-cols-[auto_1fr] sm:items-center sm:p-8">
              <div className="mx-auto flex h-52 w-36 shrink-0 items-center justify-center rounded-lg bg-brand-blue text-center shadow-md transition-transform duration-500 hover:-rotate-3 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:transform-none sm:mx-0">
                <Image
                  src="/libro-maria-diaz.jpg"
                  alt="Portada del libro Cómo protegerte de un conductor temerario, de María Díaz"
                  width={144}
                  height={208}
                  className="h-full w-full rounded-lg object-cover"
                />
              </div>

              <div>
                <p className="font-display text-sm font-semibold uppercase tracking-wide text-brand-pink">
                  Seguridad vial
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-brand-blue">
                  Cómo protegerte de un conductor temerario
                </h3>
                <p className="mt-3 text-neutral-text/80">
                  María Díaz —auditora y magíster en seguridad vial— convirtió
                  años de trabajo en la vía en una guía práctica sobre cómo
                  anticiparte al peligro y proteger tu vida y la de los demás.
                </p>
                <p className="mt-3 border-l-4 border-brand-yellow pl-4 text-sm italic text-brand-blue">
                  “Más que conductores somos vidas en movimiento, anticiparse y
                  protegerse salva vidas…”
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="https://www.amazon.com/dp/B0H85GFK1M"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue/90"
                  >
                    Comprar en Amazon
                  </a>
                  <a
                    href="https://www.amazon.com/dp/B0H85CRBR9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-brand-yellow px-6 py-3 text-sm font-semibold text-brand-blue transition hover:bg-brand-yellow/90"
                  >
                    Versión Kindle
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal retraso={120} className="h-full">
            <div className="relative grid h-full gap-6 rounded-2xl border-2 border-brand-blue/10 bg-white p-6 shadow-sm sm:grid-cols-[auto_1fr] sm:items-center sm:p-8">
              <span className="absolute right-4 top-4 rounded-full bg-brand-pink px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                Nuevo
              </span>
              <div className="mx-auto flex h-52 w-36 shrink-0 items-center justify-center rounded-lg bg-white text-center shadow-md transition-transform duration-500 hover:-rotate-3 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:transform-none sm:mx-0">
                <Image
                  src="/libro-devocional-365.jpg"
                  alt="Portada del libro Devocional 365 para descubrir tu propósito, de María Díaz Guzmán"
                  width={144}
                  height={208}
                  className="h-full w-full rounded-lg object-cover"
                />
              </div>

              <div>
                <p className="font-display text-sm font-semibold uppercase tracking-wide text-brand-pink">
                  Devocional
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-brand-blue">
                  Devocional 365 para descubrir tu propósito
                </h3>
                <p className="mt-3 text-neutral-text/80">
                  Un encuentro diario con Dios: 365 reflexiones, oraciones y
                  enseñanzas prácticas para descubrir tu propósito, fortalecer
                  tu fe y transformar tu vida, un día a la vez.
                </p>
                <p className="mt-3 text-sm font-medium text-neutral-text/70">
                  Pasta blanda US$29.99 · Kindle US$9.99
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="https://www.amazon.com/dp/994531422X"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue/90"
                  >
                    Comprar en Amazon
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Banner hacia el programa escolar (NUEVO 17/09/2026) — misma idea que
          el banner empresarial de abajo, para que /escolar también tenga un
          punto de entrada visible desde la portada. */}
      <section className="overflow-x-clip bg-brand-mamey">
        <Reveal desde="izquierda">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-12 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                ¿Eres parte de un colegio?
              </h2>
              <p className="mt-2 max-w-xl text-white/85">
                Llevamos el curso de teoría vial a tus estudiantes, organizados
                por grado y sección, con un precio que se ajusta a la cantidad de
                alumnos.
              </p>
            </div>
            <Link
              href="/escolar"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-yellow px-6 py-3 text-sm font-semibold text-brand-blue transition hover:bg-brand-yellow/90"
            >
              Conoce el programa escolar
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Banner hacia el programa empresarial */}
      <section className="overflow-x-clip bg-brand-blue">
        <Reveal desde="derecha">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-12 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                ¿Buscas capacitar a tu equipo?
              </h2>
              <p className="mt-2 max-w-xl text-white/80">
                Llevamos educación vial y manejo defensivo a empresas, con un
                plan que se ajusta al tamaño de tu grupo.
              </p>
            </div>
            <Link
              href="/empresas"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-yellow px-6 py-3 text-sm font-semibold text-brand-blue transition hover:bg-brand-yellow/90"
            >
              Conoce el programa empresarial
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Impacto — NUEVO (17/09/2026), misma fuente que la sección de
          pilares: por qué importa esto más allá del examen del INTRANT.
          ACTUALIZADO (01/11/2026): 2 columnas en móvil / 3 en tablet / 5 en
          escritorio (antes 5 columnas desde 640px quedaban apretadísimas, y
          en móvil eran 5 íconos apilados). */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {impacto.map((item, indice) => {
              const Icono = item.icono;
              return (
                <div
                  key={item.texto}
                  className="group flex flex-col items-center gap-3 text-center max-sm:last:col-span-2"
                >
                  <span
                    className="pop-hijo transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 motion-reduce:transition-none"
                    style={{ "--pop-delay": `${150 + indice * 120}ms` } as React.CSSProperties}
                  >
                    <Icono size={28} className="text-brand-blue" />
                  </span>
                  <p className="text-sm font-medium text-neutral-text">
                    {item.texto}
                  </p>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* NUEVO (17/09/2026): frase de marca, tal como la usa la fundadora
          en su volante — banner corto, sin recargar. */}
      <section className="bg-brand-yellow">
        <Reveal>
          <div className="mx-auto max-w-4xl px-4 py-10 text-center">
            <p className="font-display text-xl font-bold text-brand-blue sm:text-2xl">
              Somos embajadores de la educación vial familiar
            </p>
            <span className="mx-auto mt-3 block h-1 w-20 rounded-full bg-brand-blue" />
          </div>
        </Reveal>
      </section>

      {/* NUEVO (01/11/2026): WhatsApp, redes y correo — todo editable por la
          fundadora en el admin. Contacto mínimo a propósito: las sedes de
          práctica NO se publican (el conductor asignado le aparece a cada
          estudiante dentro de su cuenta al terminar el curso). */}
      <ConectaInicio contacto={contacto} />

      <div className="road-divider" />

      {/* CTA final */}
      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-bold text-brand-blue">
            ¿Todo listo para empezar?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-neutral-text/80">
            Crea tu cuenta, elige tu plan y empieza cuando quieras — a tu
            ritmo, sin prisa.
          </p>
          {/* NUEVO (17/09/2026): cierre con el acento manuscrito
              (--font-script, ver globals.css) — la frase del volante de la
              fundadora, único lugar de la página donde se usa esta tipografía. */}
          <p
            style={{ fontFamily: "var(--font-script)" }}
            className="mt-4 text-2xl text-brand-pink"
          >
            Hoy conduces mejor, mañana hay más historias.
          </p>
          <Link
            href="/registro"
            className="group mt-6 inline-flex items-center gap-2 rounded-full bg-brand-blue px-8 py-3 text-sm font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-brand-blue/90 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            Crear cuenta gratis
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </Link>
        </Reveal>
      </section>
    </>
  );
}