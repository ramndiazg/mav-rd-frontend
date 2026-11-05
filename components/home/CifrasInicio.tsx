import Reveal from "@/components/home/Reveal";
import Contador from "@/components/home/Contador";
import type { Cifra } from "@/lib/cifras";

/*
  Franja de cifras del Home (NUEVO 01/11/2026). Los números cuentan de 0 al
  valor al entrar en pantalla. Datos editables en el admin (ver lib/cifras.ts).
*/
export default function CifrasInicio({ cifras }: { cifras: Cifra[] }) {
  if (cifras.length === 0) return null;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-14">
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] gap-8">
          {cifras.map((cifra, i) => (
            <Reveal como="li" key={`${cifra.etiqueta}-${i}`} retraso={i * 120}>
              <div className="border-l-4 border-brand-yellow pl-5">
                <p className="font-display text-4xl font-bold leading-none text-brand-blue sm:text-5xl">
                  {cifra.modo === "numero" ? (
                    <Contador hasta={Number(cifra.valor)} prefijo={cifra.prefijo} />
                  ) : (
                    <>
                      {cifra.prefijo}
                      {cifra.valor}
                    </>
                  )}
                </p>
                <p className="mt-2 text-sm text-neutral-text/75">{cifra.etiqueta}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}