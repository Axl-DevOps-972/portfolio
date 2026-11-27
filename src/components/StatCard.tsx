"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { Award, Briefcase, HeartPulse, Users, type LucideIcon } from "lucide-react";
import type { StatIcon } from "@/data/site";

const icons: Record<StatIcon, LucideIcon> = {
  projects: Briefcase,
  experience: Award,
  clients: Users,
  passion: HeartPulse,
};

type StatCardProps = {
  value: number;
  suffix: string;
  label: string;
  icon: StatIcon;
  index?: number;
};

export function StatCard({ value, suffix, label, icon, index = 0 }: StatCardProps) {
  const Icon = icons[icon];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  // Compteur animé de 0 à la valeur finale lorsque la carte devient visible
  // (instantané si l'utilisateur a demandé à réduire les animations)
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: reduceMotion ? 0 : 1.6,
      delay: reduceMotion ? 0 : 0.3 + index * 0.12,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, index, reduceMotion]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 24 }}
      animate={inView ? { opacity: 1, x: 0 } : undefined}
      transition={{ duration: 0.6, delay: 0.2 + index * 0.12, ease: "easeOut" }}
      className="group relative flex items-center gap-4 overflow-hidden rounded-xl border border-accent/30 bg-white/3 p-4 shadow-glow-sm backdrop-blur-md transition hover:border-accent/70 hover:shadow-glow"
    >
      {/* Liseré lumineux sur l'arête haute */}
      <span className="pointer-events-none absolute inset-x-4 top-0 h-px bg-linear-to-r from-transparent via-accent/80 to-transparent" />
      {/* Reflet rouge dans l'angle */}
      <span className="pointer-events-none absolute -right-8 -top-8 size-24 rounded-full bg-accent/15 blur-2xl transition group-hover:bg-accent/30" />

      <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-accent/40 bg-accent/10 text-accent shadow-glow-sm">
        <Icon className="size-5" />
      </span>
      <div>
        <p className="text-2xl font-semibold leading-none tabular-nums">
          {/* Le compteur animé est masqué aux lecteurs d'écran ; la valeur réelle
              est toujours présente dans le HTML (lecteurs d'écran, moteurs de recherche). */}
          <span aria-hidden="true">
            {display}
            {suffix}
          </span>
          <span className="sr-only">
            {value}
            {suffix}
          </span>
        </p>
        <p className="mt-1.5 text-xs text-muted">{label}</p>
      </div>
    </motion.div>
  );
}
