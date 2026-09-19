import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { HERO } from "../data/content";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const lines = [HERO.titleLead, HERO.titleAccent, HERO.titleEnd] as const;

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.28]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      ref={ref}
      id="inicio"
      className="relative isolate min-h-[100svh] overflow-hidden bg-[color:var(--color-ink)] text-white"
    >
      <motion.div
        className="absolute inset-0"
        style={reduced ? undefined : { y: imgY, scale: imgScale }}
      >
        <motion.img
          src={HERO.image}
          alt={HERO.imageAlt}
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
          initial={reduced ? false : { scale: 1.2, opacity: 0.4 }}
          animate={{ scale: 1.08, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/58 to-black/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/45" />

      <motion.div
        className="container-site relative z-10 flex min-h-[100svh] flex-col justify-end pb-16 pt-28 md:justify-center md:pb-24 md:pt-32"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <div className="max-w-3xl">
          <motion.p
            className="eyebrow text-white/70"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {HERO.eyebrow}
          </motion.p>

          <h1 className="font-display mt-5 text-[clamp(2.2rem,6.5vw,4.8rem)] leading-[0.95] tracking-wide">
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className={`block ${i === 2 ? "text-[color:var(--color-flame)]" : i === 1 ? "text-white/90" : ""}`}
                  initial={reduced ? false : { y: "110%", rotate: 2 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.25 + i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
          >
            {HERO.subtitle}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-5"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.95 }}
          >
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
              <Link to={HERO.primaryCta.to} className="btn-primary">
                {HERO.primaryCta.label}
              </Link>
            </motion.div>
            <motion.div whileHover={{ x: 4 }}>
              <Link to={HERO.secondaryCta.to} className="btn-ghost text-white">
                {HERO.secondaryCta.label}
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-white/55 md:flex"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
      >
        <span>Scroll</span>
        <motion.span
          className="block h-8 w-px bg-white/50"
          animate={reduced ? undefined : { scaleY: [0.4, 1, 0.4], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          style={{ originY: 0 }}
        />
      </motion.div>
    </section>
  );
}
