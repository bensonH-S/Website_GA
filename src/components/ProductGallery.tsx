import { ASSETS } from "../data/content";
import { Reveal } from "../lib/motion";

const SHOTS = [
  {
    src: ASSETS.photos.productBk,
    alt: "Sanduíche de carne — Fogo na grelha",
    label: "Burger King",
  },
  {
    src: ASSETS.photos.productBkChicken,
    alt: "Sanduíche de frango Burger King",
    label: "Burger King",
  },
  {
    src: ASSETS.photos.popeyesBucket,
    alt: "Balde de tenders Popeyes",
    label: "Popeyes",
  },
  {
    src: ASSETS.photos.productPopeyes,
    alt: "Combo Popeyes — frango, batata e refrigerante",
    label: "Popeyes",
  },
] as const;

export function ProductGallery() {
  return (
    <section className="section-pad bg-[color:var(--color-paper-deep)]">
      <div className="container-site">
        <Reveal>
          <p className="eyebrow">Produto</p>
          <h2 className="font-display mt-3 max-w-2xl text-[clamp(1.8rem,4vw,3rem)] leading-tight">
            O que o cliente encontra no balcão.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {SHOTS.map((shot, i) => (
            <Reveal key={shot.src} delay={i * 0.06}>
              <figure className="group relative overflow-hidden bg-black">
                <img
                  src={shot.src}
                  alt={shot.alt}
                  className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-5 py-4 text-sm font-semibold tracking-wide text-white">
                  {shot.label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
