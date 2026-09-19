import { ABOUT_BLOCKS } from "../data/content";
import { ParallaxLayer, Reveal, Tilt3D } from "../lib/motion";

export function AboutBlocks({ limit }: { limit?: number }) {
  const blocks = limit ? ABOUT_BLOCKS.slice(0, limit) : ABOUT_BLOCKS;

  return (
    <section id="quem-somos" className="bg-[color:var(--color-paper)]">
      {blocks.map((block, index) => (
        <div
          key={block.title}
          className={`section-pad ${index % 2 === 1 ? "bg-[color:var(--color-paper-deep)]" : ""}`}
        >
          <div
            className={`container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
              block.reverse ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            <Reveal>
              <div>
                <p className="eyebrow">{block.eyebrow}</p>
                <h2 className="font-display mt-3 text-[clamp(1.8rem,4vw,3rem)] leading-tight">
                  {block.title}
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[color:var(--color-muted)] md:text-lg">
                  {block.body}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12} y={48}>
              <Tilt3D className="relative overflow-hidden" maxTilt={8} scale={1.015}>
                <ParallaxLayer speed={0.35} className="aspect-[4/5] md:aspect-[5/4]">
                  <img
                    src={block.image}
                    alt={block.imageAlt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </ParallaxLayer>
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10" />
              </Tilt3D>
            </Reveal>
          </div>
        </div>
      ))}
    </section>
  );
}
