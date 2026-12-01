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
      data-reveal
      ref={ref}
      initial={{ opacity: 0, x: 24 }}
      animate={inView ? { opacity: 1, x: 0 } : undefined}
      transition={{ duration: 0.6, delay: 0.2 + index * 0.12, ease: "easeOut" }}
      // Mobile : version compacte sans carte (icône + chiffre, libellé dessous, centrés).
      // Desktop (lg) : carte néon (icône encadrée à gauche, chiffre et libellé à droite).
      className="group relative grid grid-cols-[auto_auto] items-center justify-center gap-x-1.5 gap-y-1 text-center lg:justify-start lg:gap-x-4 lg:gap-y-1.5 lg:overflow-hidden lg:rounded-xl lg:border lg:border-accent/30 lg:bg-white/3 lg:p-4 lg:text-left lg:shadow-glow-sm lg:backdrop-blur-md lg:transition lg:hover:border-accent/70 lg:hover:shadow-glow"
    >
      {/* Liseré lumineux sur l'arête haute (desktop) */}
      <span className="pointer-events-none absolute inset-x-4 top-0 hidden h-px bg-linear-to-r from-transparent via-accent/80 to-transparent lg:block" />
      {/* Reflet rouge dans l'angle (desktop) */}
      <span className="pointer-events-none absolute -right-8 -top-8 hidden size-24 rounded-full bg-accent/15 blur-2xl transition group-hover:bg-accent/30 lg:block" />

      <span className="col-start-1 row-start-1 grid place-items-center text-accent lg:row-span-2 lg:size-11 lg:rounded-lg lg:border lg:border-accent/40 lg:bg-accent/10 lg:shadow-glow-sm">
        <Icon className="size-4 sm:size-5" />
      </span>
      <p className="col-start-2 row-start-1 text-xl font-semibold leading-none text-accent tabular-nums sm:text-2xl lg:self-end lg:text-white">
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
      <p className="col-span-2 row-start-2 text-[11px] leading-tight text-muted lg:col-span-1 lg:col-start-2 lg:self-start lg:text-xs">
        {label}
      </p>
    </motion.div>
  );
}
