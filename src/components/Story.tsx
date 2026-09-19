import { motion } from "framer-motion";
import { TIMELINE, WHY_US, ASSETS } from "../data/content";
import { Reveal, Stagger, StaggerItem, Tilt3D } from "../lib/motion";

export function Timeline() {
  return (
    <section
      id="historia"
      className="section-pad relative overflow-hidden bg-[color:var(--color-ink)] text-white"
    >
      <div className="pointer-events-none absolute inset-0 opacity-25">
        <img
          src={ASSETS.photos.neon}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--color-ink)] via-[color:var(--color-ink)]/90 to-[color:var(--color-ink)]" />
      </div>

      <div className="container-site relative z-10">
        <Reveal>
          <p className="eyebrow text-white/55">Nossa trajetória</p>
          <h2 className="font-display mt-3 max-w-2xl text-[clamp(1.8rem,4vw,3rem)] leading-tight">
            Nossa História
          </h2>
          <p className="mt-4 max-w-xl text-white/65">
            Da primeira unidade à operação multi-marca: uma jornada de
            construção, disciplina e ambição no fast food brasileiro.
          </p>
        </Reveal>

        <ol className="mt-14 space-y-0">
          {TIMELINE.map((item, i) => (
            <Reveal key={item.year} delay={i * 0.08}>
              <li className="grid gap-4 border-t border-white/15 py-8 md:grid-cols-[7rem_1fr_auto] md:items-center md:gap-10">
                <motion.p
                  className="font-display text-3xl text-[color:var(--color-flame)] md:text-4xl"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  {item.year}
                </motion.p>
                <p className="text-base leading-relaxed text-white/75 md:text-lg">
                  {item.text}
                </p>
                <span className="hidden font-display text-5xl text-white/10 md:block">
                  0{i + 1}
                </span>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="section-pad bg-[color:var(--color-paper)]">
      <div className="container-site">
        <Reveal>
          <p className="eyebrow">Por que o Grupo Alvim</p>
          <h2 className="font-display mt-3 max-w-2xl text-[clamp(1.8rem,4vw,3rem)] leading-tight">
            Transparência & Confiança
          </h2>
          <p className="mt-4 max-w-2xl text-[color:var(--color-muted)]">
            O Grupo Alvim acredita na transparência como base de toda parceria
            duradoura. Mantemos nossos investidores sempre informados sobre
            resultados, estratégias e oportunidades de crescimento.
          </p>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2">
          {WHY_US.map((item) => (
            <StaggerItem key={item.title}>
              <Tilt3D className="h-full border border-[color:var(--color-line)] bg-white p-6 md:p-8">
                <h3 className="font-display text-xl tracking-wide">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[color:var(--color-muted)]">
                  {item.body}
                </p>
              </Tilt3D>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
