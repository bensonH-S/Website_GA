import { BRANDS } from "../data/content";
import { Reveal, Stagger, StaggerItem, Tilt3D } from "../lib/motion";

export function Brands() {
  return (
    <section id="marcas" className="section-pad bg-[color:var(--color-ink)] text-white">
      <div className="container-site">
        <Reveal>
          <p className="eyebrow text-white/50">Marcas operadas</p>
          <h2 className="font-display mt-3 max-w-2xl text-[clamp(1.8rem,4vw,3rem)] leading-tight">
            Portfólio global, operação local.
          </h2>
          <p className="mt-4 max-w-xl text-white/65">
            Operamos Burger King e Popeyes com o mesmo padrão: produto,
            gente e experiência no dia a dia.
          </p>
        </Reveal>

        <Stagger className="mt-14 grid gap-6 lg:grid-cols-2">
          {BRANDS.map((brand) => (
            <StaggerItem key={brand.name}>
              <Tilt3D className="relative h-full overflow-hidden border border-white/10 bg-[#141414]">
                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex h-12 max-w-[10rem] items-center rounded-full bg-white px-4 py-2 shadow-lg">
                    <img
                      src={brand.logo}
                      alt={`Logo ${brand.name}`}
                      className="logo-img logo-img--brand"
                      loading="lazy"
                      width={120}
                      height={32}
                    />
                  </div>
                </div>
                <div className="p-7 md:p-9">
                  <h3 className="font-display text-2xl tracking-wide">
                    {brand.name}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
                    {brand.description}
                  </p>
                </div>
              </Tilt3D>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
