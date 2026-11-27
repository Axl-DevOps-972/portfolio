"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUp } from "lucide-react";

// Bouton rond flottant (bas droite) : apparaît après un peu de défilement
// et ramène en haut de la page.
export function BackToTop({ threshold = 400 }: { threshold?: number }) {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > threshold));

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#accueil"
          aria-label="Revenir en haut de la page"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.25 }}
          className="group fixed bottom-6 right-6 z-40 grid size-12 place-items-center rounded-full border border-accent/60 bg-ink/70 text-accent shadow-glow backdrop-blur-md transition hover:border-accent hover:text-white hover:shadow-glow-lg sm:bottom-8 sm:right-8"
        >
          {/* Anneau extérieur, rappel du cercle néon du portrait */}
          <span className="absolute -inset-1.5 rounded-full border border-accent/25" />
          <ArrowUp className="size-5 transition-transform group-hover:-translate-y-0.5" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
