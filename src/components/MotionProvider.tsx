"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

// Applique à toutes les animations Motion le réglage « réduire les animations »
// de l'appareil : les déplacements sont supprimés, seuls les fondus sont conservés.
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
