"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

type ScanRevealProps = {
  children: ReactNode;
  className?: string;
  /** Délai en secondes, pour décaler plusieurs cartes */
  delay?: number;
  /** Part de l'élément (0 à 1) qui doit être visible pour lancer le balayage */
  amount?: number;
};

const DURATION = 1;

// Apparition « scanner » : une ligne de lumière rouge balaie l'élément de haut en bas
// et le dévoile au fur et à mesure.
// - Le dévoilement utilise clip-path. Les marges négatives (-25 %) laissent dépasser
//   la lueur néon et l'inclinaison de TiltCard une fois l'animation terminée.
// - « Réduire les animations » : pas de ligne, l'élément apparaît d'un coup.
// - Sans JavaScript : le filet de sécurité de globals.css ([data-reveal]) retire le clip-path.
export function ScanReveal({ children, className = "", delay = 0, amount = 0.25 }: ScanRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount });
  const reduceMotion = useReducedMotion();

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        data-reveal
        className="h-full"
        initial={{ clipPath: "inset(-25% -25% 100% -25%)" }}
        animate={inView ? { clipPath: "inset(-25% -25% -25% -25%)" } : undefined}
        transition={{ duration: reduceMotion ? 0 : DURATION, delay, ease: [0.65, 0, 0.35, 1] }}
      >
        {children}
      </motion.div>

      {!reduceMotion && (
        // Ligne de balayage : trait rouge lumineux précédé d'une traîne dégradée
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 z-10 h-16 -translate-y-full"
          initial={{ top: "0%", opacity: 0 }}
          animate={inView ? { top: ["0%", "100%"], opacity: [1, 1, 0] } : undefined}
          transition={{ duration: DURATION, delay, ease: [0.65, 0, 0.35, 1], times: [0, 0.85, 1] }}
        >
          <div className="h-full bg-linear-to-b from-transparent to-accent/25" />
          <div className="h-0.5 rounded-full bg-accent shadow-glow" />
        </motion.div>
      )}
    </div>
  );
}
