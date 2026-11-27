// Silhouette provisoire (profil tourné vers la gauche, éclairage rouge sur le contour).
// À remplacer par la vraie photo : public/portrait.png + next/image.
import { useId } from "react";

const PROFILE =
  "M232 62C184 58 152 88 146 124L141 152C133 162 126 172 122 181C119 188 125 192 134 193L135 202C132 208 135 212 141 214C137 220 140 226 147 228C151 242 161 252 176 255L182 292C122 302 72 342 52 420L40 500H400V382C382 332 342 302 302 287L292 242C322 212 333 172 322 122C312 82 282 64 232 62Z";

export function Silhouette({ className = "" }: { className?: string }) {
  // Identifiants uniques par instance : la silhouette est rendue deux fois
  // (fond sur mobile, colonne sur desktop). Avec des id identiques, le navigateur
  // utiliserait les dégradés/masques de la copie masquée et n'afficherait rien.
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const id = (name: string) => `sil-${name}-${uid}`;
  const ref = (name: string) => `url(#${id(name)})`;

  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role="img"
      aria-label="Portrait provisoire"
    >
      <defs>
        <linearGradient id={id("body")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1c1c22" />
          <stop offset="60%" stopColor="#0b0b0e" />
          <stop offset="100%" stopColor="#050506" />
        </linearGradient>
        <linearGradient id={id("rim")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" style={{ stopColor: "var(--color-accent)" }} />
          <stop offset="45%" style={{ stopColor: "var(--color-accent)" }} stopOpacity="0.35" />
          <stop offset="70%" style={{ stopColor: "var(--color-accent)" }} stopOpacity="0" />
        </linearGradient>
        {/* Masque de fondu : opaque en haut, transparent tout en bas.
            Laisse voir le fond (lueurs, grille) au lieu de peindre un rectangle noir.
            Le fondu commence sous le cercle néon (≈ 91 % de la hauteur) pour que
            le buste reste opaque devant le cercle. */}
        <linearGradient id={id("fade")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="91%" stopColor="#fff" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={id("mask")} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="500">
          <rect width="400" height="500" fill={ref("fade")} />
        </mask>
        <filter id={id("blur")} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <g mask={ref("mask")}>
        {/* Halo diffus derrière le contour */}
        <path d={PROFILE} fill="none" stroke={ref("rim")} strokeWidth="14" filter={ref("blur")} opacity="0.7" />
        {/* Corps */}
        <path d={PROFILE} fill={ref("body")} />
        {/* Liseré lumineux net */}
        <path d={PROFILE} fill="none" stroke={ref("rim")} strokeWidth="2" />
      </g>
    </svg>
  );
}
