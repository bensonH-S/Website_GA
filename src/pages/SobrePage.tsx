import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { AboutBlocks } from "../components/AboutBlocks";
import { Timeline } from "../components/Story";
import { ASSETS } from "../data/content";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { ParallaxLayer } from "../lib/motion";

export function SobrePage() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    document.title = "Grupo Alvim - Sobre Nós";
  }, []);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[color:var(--color-ink)] text-white">
        <ParallaxLayer speed={0.4} className="absolute inset-0">
          <img
            src={ASSETS.photos.interior}
            alt="Sobre o Grupo Alvim"
            className="h-full w-full object-cover opacity-50"
            fetchPriority="high"
          />
        </ParallaxLayer>
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/50 to-black/80" />
        <motion.div
          className="container-site relative z-10 flex min-h-[70vh] flex-col justify-end pb-16 pt-32"
          initial={reduced ? false : { opacity: 0, y: 40, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformPerspective: 1000 }}
        >
          <p className="eyebrow text-white/60">Sobre nós</p>
          <h1 className="font-display mt-4 max-w-3xl text-[clamp(2.4rem,6vw,4.8rem)] leading-[0.95]">
            Especialistas em operar franquias que transformam momentos em
            experiências memoráveis.
          </h1>
          <p className="mt-6 max-w-xl text-white/75">
            Holding de franquias com operação consolidada e cultura de
            excelência no Centro-Oeste do Brasil.
          </p>
          <Link to="/franqueado" className="btn-primary mt-8 w-fit">
            Seja um investidor
          </Link>
        </motion.div>
      </section>
      <AboutBlocks />
      <Timeline />
    </>
  );
}
