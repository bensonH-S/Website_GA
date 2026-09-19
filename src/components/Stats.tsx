import { useEffect, useRef, useState } from "react";
import { STATS } from "../data/content";
import { Reveal, Stagger, StaggerItem } from "../lib/motion";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

function useCountUp(target: number, active: boolean, duration = 1200) {
  const [value, setValue] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setValue(target);
      return;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, duration, reduced, target]);

  return value;
}

function StatItem({
  value,
  suffix,
  label,
  active,
}: {
  value: number;
  suffix: string;
  label: string;
  active: boolean;
}) {
  const n = useCountUp(value, active);
  return (
    <div className="border-t border-[color:var(--color-line)] pt-6 md:border-t-0 md:border-l md:pl-8 md:first:border-l-0 md:first:pl-0">
      <p className="font-display text-[clamp(2.6rem,5vw,4rem)] leading-none text-[color:var(--color-flame)]">
        {n}
        {suffix}
      </p>
      <p className="mt-3 text-sm font-medium text-[color:var(--color-muted)]">
        {label}
      </p>
    </div>
  );
}

export function Stats() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(true);
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="section-pad bg-[color:var(--color-paper)]">
      <div className="container-site">
        <Reveal>
          <p className="eyebrow">Em números</p>
          <h2 className="font-display mt-3 max-w-2xl text-[clamp(1.8rem,4vw,3rem)] leading-tight">
            Escala construída com operação diária.
          </h2>
        </Reveal>

        <Stagger className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <StaggerItem key={stat.label}>
              <StatItem
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                active={active}
              />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
