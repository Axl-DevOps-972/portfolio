"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import type { Portrait } from "@/data/site";
import {
  PORTRAIT_FILTERS,
  PORTRAIT_FRAME_CLASS,
  PORTRAIT_FRAME_STYLE,
  PORTRAIT_IMAGE_CLASS,
  PORTRAIT_SIZES,
  type PortraitVariant,
} from "@/components/portrait-styles";

// Utilisé seulement quand il y a PLUSIEURS portraits (un différent à chaque visite).
// Avec un seul portrait, HeroPortrait l'affiche directement côté serveur, préchargé (plus rapide).

const STORAGE_KEY = "kwd97-portrait";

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

export function PortraitRotator({ portraits, variant }: { portraits: Portrait[]; variant: PortraitVariant }) {
  // Côté serveur (page pré-générée) : aucun portrait, le choix se fait dans le navigateur.
  const index = useSyncExternalStore(noopSubscribe, () => pickIndex(portraits.length), () => null);
  if (index === null) return null;

  const portrait = portraits[index];

  return (
    <motion.div
      key={portrait.src}
      className={PORTRAIT_FRAME_CLASS}
      style={PORTRAIT_FRAME_STYLE}
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
    >
      <Image
        src={portrait.src}
        alt={portrait.alt}
        width={portrait.width}
        height={portrait.height}
        sizes={PORTRAIT_SIZES}
        loading="eager"
        className={PORTRAIT_IMAGE_CLASS}
        style={{ filter: PORTRAIT_FILTERS[variant] }}
        draggable={false}
      />
    </motion.div>
  );
}
