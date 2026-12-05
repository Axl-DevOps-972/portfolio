// Réglages partagés des portraits de l'accueil (portrait unique affiché par le serveur,
// ou rotation de plusieurs portraits dans le navigateur).

// Traitements visuels, appliqués en CSS par-dessus l'image détourée.
// Le contour rouge suit la forme exacte du personnage grâce à drop-shadow (qui respecte la transparence).
export const PORTRAIT_FILTERS = {
  // Silhouette : forme noire + fin contour rouge, sans lueur externe diffuse
  silhouette: "brightness(0.08) contrast(1.2) drop-shadow(-2px 0 0 var(--color-accent))",
  "clair-obscur":
    "grayscale(1) brightness(0.5) contrast(1.25) sepia(1) hue-rotate(-40deg) saturate(2.6) drop-shadow(-2px 0 0 var(--color-accent)) drop-shadow(0 0 16px color-mix(in srgb, var(--color-accent) 50%, transparent))",
} as const;

export type PortraitVariant = keyof typeof PORTRAIT_FILTERS;

// Cadre fixe autour du cercle, légèrement agrandi : le portrait y est ajusté entier (object-contain),
// aligné en bas à droite. Le débordement vers le texte est limité à 8 %.
export const PORTRAIT_FRAME_CLASS = "pointer-events-none absolute top-[-8%] bottom-0 left-[-8%] right-0";

// Fondu vers le bas : la photo est coupée à la taille, le bas du buste s'efface dans le fond.
// Il commence sous le cercle néon (≈ 91 % de la hauteur), sinon le cercle se verrait à travers le buste.
export const PORTRAIT_FRAME_STYLE = {
  maskImage: "linear-gradient(to bottom, #000 91%, transparent)",
  WebkitMaskImage: "linear-gradient(to bottom, #000 91%, transparent)",
} as const;

export const PORTRAIT_IMAGE_CLASS = "size-full select-none object-contain object-right-bottom";

// Largeur affichée : ~45 % de l'écran sur desktop, un peu plus que l'écran sur mobile
// (le portrait y déborde à droite, en fond)
export const PORTRAIT_SIZES = "(min-width: 1024px) 45vw, 100vw";
