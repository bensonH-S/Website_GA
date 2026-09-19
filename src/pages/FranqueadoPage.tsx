import { useEffect } from "react";
import { motion } from "framer-motion";
import { ContactForm } from "../components/ContactForm";
import { WhyUs } from "../components/Story";
import { ASSETS } from "../data/content";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { ParallaxLayer } from "../lib/motion";

export function FranqueadoPage() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    document.title = "Grupo Alvim - Seja um investidor";
  }, []);

  return (
    <>
      <section
        id="hero-investidor"
        className="relative isolate overflow-hidden bg-[color:var(--color-ink)] text-white"
      >
        <ParallaxLayer speed={0.35} className="absolute inset-0">
          <img
            src={ASSETS.photos.night}
            alt="Seja um investidor Grupo Alvim"
            className="h-full w-full object-cover opacity-55"
            fetchPriority="high"
          />
        </ParallaxLayer>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
        <motion.div
          className="container-site relative z-10 flex min-h-[72vh] flex-col justify-end pb-16 pt-32 md:justify-center"
          initial={reduced ? false : { opacity: 0, y: 40, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformPerspective: 1000 }}
        >
          <p className="eyebrow text-white/65">Franqueado / Investidor</p>
          <h1 className="font-display mt-4 max-w-3xl text-[clamp(2.4rem,6vw,4.8rem)] leading-[0.95]">
            Junte-se ao Grupo Alvim
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/75">
            Tenha o suporte de quem entende de fast food como ninguém — da
            implantação à operação diária.
          </p>
          <a href="#contato" className="btn-primary mt-8 w-fit">
            Preencher formulário
          </a>
        </motion.div>
      </section>
      <WhyUs />
      <ContactForm compact />
    </>
  );
}
