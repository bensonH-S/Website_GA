import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  type MotionProps,
} from "framer-motion";
import {
  useRef,
  type ReactNode,
  type MouseEvent,
} from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
} & MotionProps;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 48,
  ...rest
}: RevealProps) {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 40, scale: 0.94 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.75, ease: EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function Tilt3D({
  children,
  className,
  maxTilt = 10,
  scale = 1.02,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  scale?: number;
}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawY, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(rawX, { stiffness: 200, damping: 20 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.35), transparent 55%)`;

  function onMove(e: MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawX.set((px - 0.5) * maxTilt * 2);
    rawY.set((0.5 - py) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
  }

  function onLeave() {
    rawX.set(0);
    rawY.set(0);
    glareX.set(50);
    glareY.set(50);
  }

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={`tilt-surface ${className ?? ""}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={{ scale }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        transformStyle: "preserve-3d",
      }}
    >
      <div style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }}>
        {children}
      </div>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: glare, opacity: 0.7 }}
      />
    </motion.div>
  );
}

export function ParallaxLayer({
  children,
  className,
  speed = 0.3,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`${-14 * speed}%`, `${14 * speed}%`]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.05, 1.14]);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className} style={{ overflow: "hidden" }}>
      <motion.div style={{ y, scale, willChange: "transform" }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

/** Scroll choreography: media expands from inset to full-bleed */
export function ScrollExpandMedia({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const width = useTransform(scrollYProgress, [0.05, 0.45], ["72%", "100%"]);
  const radius = useTransform(scrollYProgress, [0.05, 0.45], [28, 0]);
  const scale = useTransform(scrollYProgress, [0.05, 0.45], [0.92, 1]);
  const overlay = useTransform(scrollYProgress, [0.2, 0.55], [0.15, 0.45]);
  const textY = useTransform(scrollYProgress, [0.25, 0.55], [40, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.28, 0.5], [0, 1]);

  return (
    <section ref={ref} className="relative bg-[color:var(--color-ink)] py-8 md:py-16">
      <div className="flex min-h-[70vh] items-center justify-center md:min-h-[85vh]">
        <motion.div
          className="relative overflow-hidden"
          style={
            reduced
              ? { width: "100%", borderRadius: 0 }
              : { width, borderRadius: radius, scale }
          }
        >
          <div className="relative aspect-[16/10] w-full md:aspect-[21/9]">
            <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
            <motion.div
              className="absolute inset-0 bg-black"
              style={{ opacity: reduced ? 0.35 : overlay }}
            />
            {caption ? (
              <motion.div
                className="absolute inset-x-0 bottom-0 p-6 md:p-10"
                style={
                  reduced
                    ? undefined
                    : { y: textY, opacity: textOpacity }
                }
              >
                <p className="font-display text-2xl text-white md:text-4xl">
                  {caption}
                </p>
              </motion.div>
            ) : null}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Marquee({
  children,
  className,
  duration = 28,
}: {
  children: ReactNode;
  className?: string;
  duration?: number;
}) {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        className="flex w-max gap-10"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
}
