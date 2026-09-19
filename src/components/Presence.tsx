import { useMemo, useState } from "react";
import { REGIONS } from "../data/content";
import { storesByRegion, STORES } from "../data/stores";
import { Reveal, Stagger, StaggerItem, Tilt3D } from "../lib/motion";

export function Presence() {
  const grouped = useMemo(() => storesByRegion(), []);
  const [region, setRegion] = useState(grouped[0]?.[0] ?? "");
  const current = grouped.find(([name]) => name === region)?.[1] ?? [];

  return (
    <section id="presenca" className="section-pad bg-[color:var(--color-paper)]">
      <div className="container-site">
        <Reveal>
          <p className="eyebrow">Nossa presença</p>
          <h2 className="font-display mt-3 max-w-3xl text-[clamp(1.8rem,4vw,3rem)] leading-tight">
            Operação consolidada no Centro-Oeste e expansão no Sudeste.
          </h2>
          <p className="mt-4 max-w-2xl text-[color:var(--color-muted)]">
            Mais de {STORES.length} endereços em operação. Selecione uma região
            para ver os detalhes das lojas.
          </p>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 md:grid-cols-2">
          {REGIONS.map((item) => (
            <StaggerItem key={item.id}>
              <Tilt3D className="h-full overflow-hidden border border-[color:var(--color-line)] bg-white">
                <article>
                  <img
                    src={item.map}
                    alt={item.mapAlt}
                    className="aspect-[16/10] w-full object-cover"
                    loading="lazy"
                  />
                  <div className="p-6">
                    <h3 className="font-display text-2xl tracking-wide">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[color:var(--color-muted)]">
                      {item.subtitle}
                    </p>
                  </div>
                </article>
              </Tilt3D>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-14" delay={0.05}>
          <div className="flex flex-col gap-6 border border-[color:var(--color-line)] bg-white p-5 md:p-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow">Lojas por região</p>
                <h3 className="font-display mt-2 text-2xl">Endereços</h3>
              </div>
              <label className="field max-w-sm md:w-72">
                <span className="sr-only">Filtrar região</span>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  aria-label="Filtrar por região"
                >
                  {grouped.map(([name, list]) => (
                    <option key={name} value={name}>
                      {name} ({list.length})
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {current.map((store) => (
                <li
                  key={`${store.region}-${store.name}`}
                  className="border-t border-[color:var(--color-line)] pt-3 text-sm leading-relaxed"
                >
                  <p className="font-semibold">{store.region}</p>
                  <p className="mt-1 text-[color:var(--color-muted)]">
                    {store.name}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
