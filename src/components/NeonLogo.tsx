"use client";

import { useId, useState, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { site } from "@/data/site";

// Dimensions du dessin (unités SVG)
const VIEW_W = 112;
const VIEW_H = 34;
// Réglages de la lumière
const LIGHT_RADIUS = 16; // rayon du halo autour du pointeur
const DASH = 18; // longueur d'un filet
const GAP = 70; // espace entre deux filets
const LAP_SECONDS = 2.6; // durée d'un tour

const textProps = {
  x: 2,
  y: 27,
  fontSize: 30,
  fontWeight: 800,
  letterSpacing: -0.5,
  style: { fontFamily: "var(--font-geist-sans), system-ui, sans-serif" },
} as const;

// Logo « KWD97 » : lettres noires qui se confondent avec le fond, à peine soulignées d'un contour.
// Au survol de la souris, un halo de lumière suit le pointeur : seule la zone éclairée s'allume
// (contour rouge + filets qui courent sur les lettres). Le reste du logo reste noir.
// - Souris uniquement : au doigt (mobile, tablette), le logo garde son état de repos.
// - « Réduire les animations » : le halo suit toujours la souris, mais les filets ne courent pas.
export function NeonLogo({ className = "" }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const maskId = `logo-light-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const gradientId = `${maskId}-grad`;

  const [lit, setLit] = useState(false);
  // Position du pointeur dans le dessin, avec un léger ressort pour un mouvement fluide
  const x = useMotionValue(VIEW_W / 2);
  const y = useMotionValue(VIEW_H / 2);
  const cx = useSpring(x, { stiffness: 400, damping: 35 });
  const cy = useSpring(y, { stiffness: 400, damping: 35 });

  function handleMove(e: PointerEvent<HTMLAnchorElement>) {
    if (e.pointerType !== "mouse") return;
    const svg = e.currentTarget.querySelector("svg");
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    x.set(((e.clientX - rect.left) / rect.width) * VIEW_W);
    y.set(((e.clientY - rect.top) / rect.height) * VIEW_H);
    if (!lit) setLit(true);
  }

  return (
    <a
      href="#accueil"
      // Le libellé commence par le texte visible (« KWD97 ») : indispensable pour la commande vocale
      aria-label={`${site.initials} — retour à l'accueil`}
      className={`block ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={() => setLit(false)}
    >
      <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="h-8 w-auto overflow-visible" aria-hidden="true">
        <defs>
          {/* Halo : opaque au centre, qui s'estompe vers le bord */}
          <radialGradient id={gradientId}>
            <stop offset="0%" stopColor="#fff" stopOpacity="1" />
            <stop offset="55%" stopColor="#fff" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id={maskId} maskUnits="userSpaceOnUse" x={-20} y={-20} width={VIEW_W + 40} height={VIEW_H + 40}>
            <motion.circle cx={cx} cy={cy} r={LIGHT_RADIUS} fill={`url(#${gradientId})`} />
          </mask>
        </defs>

        {/* Repos : lettres noires, contour à peine visible.
            Écrans tactiles (pointer-coarse : pas de souris pour éclairer le logo) :
            contour rouge plus franc et légère lueur, pour que le logo reste bien lisible. */}
        <text
          {...textProps}
          fill="#050506"
          stroke="rgba(255,42,42,0.16)"
          strokeWidth={0.8}
          className="pointer-coarse:stroke-accent/85 pointer-coarse:stroke-1 pointer-coarse:drop-shadow-glow"
        >
          {site.initials}
        </text>

        {/* Zone éclairée par le pointeur uniquement */}
        <motion.g
          mask={`url(#${maskId})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: lit ? 1 : 0 }}
          transition={{ duration: 0.35 }}
        >
          {/* Contour allumé */}
          <text {...textProps} fill="rgba(255,42,42,0.08)" stroke="rgba(255,42,42,0.55)" strokeWidth={0.9}>
            {site.initials}
          </text>
          {/* Filets qui courent sur les lettres */}
          <motion.text
            {...textProps}
            fill="none"
            stroke="#ff2a2a"
            strokeWidth={1.2}
            strokeLinecap="round"
            strokeDasharray={reduceMotion ? undefined : `${DASH} ${GAP}`}
            initial={{ strokeDashoffset: 0 }}
            animate={reduceMotion ? undefined : { strokeDashoffset: -(DASH + GAP) }}
            transition={{ duration: LAP_SECONDS, repeat: Infinity, ease: "linear" }}
            style={{ ...textProps.style, filter: "drop-shadow(0 0 3px #ff2a2a)" }}
          >
            {site.initials}
          </motion.text>
        </motion.g>
      </svg>
    </a>
  );
}
