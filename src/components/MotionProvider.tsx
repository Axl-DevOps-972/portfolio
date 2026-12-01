"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "motion/react";

// Applique à toutes les animations Motion le réglage « réduire les animations »
// de l'appareil : les déplacements sont supprimés, seuls les fondus sont conservés.
export function MotionProvider({ children }: { children: ReactNode }) {
  // Signale que le JavaScript a pris le relais : désactive le filet de sécurité CSS
  // des éléments animés (voir [data-reveal] dans globals.css).
  useEffect(() => {
    document.documentElement.classList.add("js-ready");
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
