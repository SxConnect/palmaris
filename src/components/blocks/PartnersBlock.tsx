import Link from "next/link";

import type { PartnersData } from "@/lib/blocks";

/**
 * Seção de Parceiros da Palmaris Soluções conforme mockup:
 * "Parceiros que ampliam possibilidades" com destaque para os logos da Pesco e Engezer.
 */
export default function PartnersBlock({ data }: { data: PartnersData }) {
  return (
    <section id="parceiros" className="relative scroll-mt-20 overflow-hidden bg-slate-50/70 py-20 sm:py-24">
      {/* Grafismos decorativos laterais tech (chevrons industriais em azul) */}
      <div
        className="pointer-events-none absolute -left-10 top-1/2 -translate-y-1/2 opacity-35"
        aria-hidden="true"
      >
        <div className="flex -skew-x-12 gap-2.5">
          <div className="h-28 w-3 rounded-full bg-brand-300" />
          <div className="h-28 w-3 rounded-full bg-brand-500" />
          <div className="h-28 w-3 rounded-full bg-brand-700" />
        </div>
      </div>

      <div
        className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 opacity-35"
        aria-hidden="true"
      >
        <div className="flex -skew-x-12 gap-2.5">
          <div className="h-28 w-3 rounded-full bg-brand-700" />
          <div className="h-28 w-3 rounded-full bg-brand-500" />
          <div className="h-28 w-3 rounded-full bg-brand-300" />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {data.title}
          </h2>
          {data.subtitle ? (
            <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">
              {data.subtitle}
            </p>
          ) : null}
        </div>

        {/* Vitrine de parceiros com cards, descrição e link Leia mais */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((partner, index) => (
            <div
              key={index}
              className="group flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition duration-300 hover:border-brand-300 hover:shadow-md"
            >
              <div className="flex h-24 items-center justify-center">
                {partner.logoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={partner.logoUrl}
                    alt={partner.name}
                    className="max-h-16 max-w-[200px] w-auto object-contain transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <span className="text-2xl font-black tracking-wider text-slate-900">{partner.name}</span>
                )}
              </div>
              {partner.category ? (
                <span className="mt-3 block text-xs font-semibold tracking-wider text-brand-600 uppercase text-center">
                  {partner.category}
                </span>
              ) : null}
              {partner.description ? (
                <p className="mt-3 text-sm text-slate-600 text-center">{partner.description}</p>
              ) : null}
              {partner.linkUrl ? (
                <Link href={partner.linkUrl} className="mt-4 text-center text-sm font-semibold text-brand-600 hover:text-brand-700 hover:underline">
                  Leia mais →
                </Link>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
