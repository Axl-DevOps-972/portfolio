"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Délai en secondes, pour décaler plusieurs éléments les uns après les autres */
  delay?: number;
  /** Direction d'arrivée de l'élément */
  from?: "bottom" | "left" | "right";
  /** Part de l'élément (0 à 1) qui doit être visible pour déclencher l'apparition */
  amount?: number;
};

const offsets = {
  bottom: { x: 0, y: 28 },
  left: { x: -28, y: 0 },
  right: { x: 28, y: 0 },
};

// Fait apparaître son contenu (fondu + glissé) quand il arrive à l'écran, une seule fois.
// Avec le réglage « réduire les animations », MotionProvider supprime le glissé : seul le fondu reste.
export function Reveal({ children, className, delay = 0, from = "bottom", amount = 0.25 }: RevealProps) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
