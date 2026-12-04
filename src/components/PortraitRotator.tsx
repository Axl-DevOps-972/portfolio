"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import type { Portrait } from "@/data/site";

const STORAGE_KEY = "kwd97-portrait";

// Traitements visuels, appliqués en CSS par-dessus la photo détourée.
// Le contour rouge suit la forme exacte du personnage grâce à drop-shadow (qui respecte la transparence).
const STYLES = {
  silhouette:
    "brightness(0.08) contrast(1.2) drop-shadow(-2px 0 0 var(--color-accent)) drop-shadow(0 0 14px color-mix(in srgb, var(--color-accent) 55%, transparent))",
  "clair-obscur":
    "grayscale(1) brightness(0.5) contrast(1.25) sepia(1) hue-rotate(-40deg) saturate(2.6) drop-shadow(-2px 0 0 var(--color-accent)) drop-shadow(0 0 16px color-mix(in srgb, var(--color-accent) 50%, transparent))",
} as const;

// Choix du portrait, une seule fois par chargement de page : le suivant de celui vu à la visite
// précédente (mémorisé dans le navigateur), pour qu'un visiteur qui revient en découvre un nouveau.
let chosen: number | null = null;
function pickIndex(count: number) {
  if (chosen === null) {
    let previous = -1;
    try {
      previous = Number(localStorage.getItem(STORAGE_KEY) ?? -1);
    } catch {
      // Stockage indisponible (navigation privée stricte) : on commence au premier portrait
    }
    chosen = Number.isInteger(previous) ? (previous + 1) % count : 0;
    try {
      localStorage.setItem(STORAGE_KEY, String(chosen));
    } catch {}
  }
  return chosen;
}
const noopSubscribe = () => () => {};

export function PortraitRotator({
  portraits,
  variant,
}: {
  portraits: Portrait[];
  variant: keyof typeof STYLES;
}) {
  // Côté serveur (page pré-générée) : aucun portrait, le choix se fait dans le navigateur.
  const index = useSyncExternalStore(noopSubscribe, () => pickIndex(portraits.length), () => null);
  if (index === null) return null;

  const portrait = portraits[index];

  return (
    // Cadre fixe autour du cercle, légèrement agrandi : chaque portrait y est ajusté entier
    // (object-contain), aligné en bas à droite. Le débordement vers le texte est limité à 8 %,
    // quelle que soit la pose (bras tendu, ordinateur…).
    <motion.div
      key={portrait.src}
      className="pointer-events-none absolute top-[-8%] bottom-0 left-[-8%] right-0"
      // Fondu vers le bas : la photo est coupée à la taille, le bas du buste s'efface dans le fond.
      // Il commence sous le cercle néon (≈ 91 % de la hauteur), sinon le cercle se verrait à travers le buste.
      style={{
        maskImage: "linear-gradient(to bottom, #000 91%, transparent)",
        WebkitMaskImage: "linear-gradient(to bottom, #000 91%, transparent)",
      }}
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
    >
      <Image
        src={portrait.src}
        alt={portrait.alt}
        width={portrait.width}
        height={portrait.height}
        sizes="(min-width: 1024px) 45vw, 95vw"
        loading="eager"
        className="size-full select-none object-contain object-right-bottom"
        style={{ filter: STYLES[variant] }}
        draggable={false}
      />
    </motion.div>
  );
}
