"use client";

import { useState, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

// Inclinaison maximale (en degrés) et rayon de la lueur (en px)
const MAX_TILT = 7;
const GLOW_RADIUS = 260;

// Carte qui s'incline vers la souris et révèle une lueur rouge sous le curseur.
// Souris uniquement : rien ne se passe au doigt ni au stylet (pas de survol sur mobile).
// Avec « réduire les animations », l'inclinaison est supprimée et seule la lueur reste.
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  // Position du curseur dans la carte : 0 → 1 (pour l'inclinaison) et en px (pour la lueur)
  const ratioX = useMotionValue(0.5);
  const ratioY = useMotionValue(0.5);
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);

  // Ressorts : l'inclinaison suit le curseur avec souplesse au lieu de sauter
  const springX = useSpring(ratioX, { stiffness: 180, damping: 18 });
  const springY = useSpring(ratioY, { stiffness: 180, damping: 18 });
  const rotateY = useTransform(springX, [0, 1], [-MAX_TILT, MAX_TILT]);
  const rotateX = useTransform(springY, [0, 1], [MAX_TILT, -MAX_TILT]);

  const glow = useMotionTemplate`radial-gradient(${GLOW_RADIUS}px circle at ${glowX}px ${glowY}px, color-mix(in srgb, var(--color-accent) 22%, transparent), transparent 70%)`;

  function handleMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    ratioX.set((e.clientX - rect.left) / rect.width);
    ratioY.set((e.clientY - rect.top) / rect.height);
    glowX.set(e.clientX - rect.left);
    glowY.set(e.clientY - rect.top);
  }

  function handleLeave() {
    // Retour en douceur à plat
    ratioX.set(0.5);
    ratioY.set(0.5);
    setHovered(false);
  }

  return (
    <motion.div
      className={`relative h-full ${className}`}
      style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
      {/* Lueur qui suit le curseur, posée sur la carte sans bloquer les clics */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-300"
        style={{ background: glow, opacity: hovered ? 1 : 0 }}
      />
    </motion.div>
  );
}
