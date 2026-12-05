import Image from "next/image";
import { PortraitRotator } from "@/components/PortraitRotator";
import {
  PORTRAIT_FILTERS,
  PORTRAIT_FRAME_CLASS,
  PORTRAIT_FRAME_STYLE,
  PORTRAIT_IMAGE_CLASS,
  PORTRAIT_SIZES,
} from "@/components/portrait-styles";
import { Silhouette } from "@/components/Silhouette";
import { portraitStyle, portraits } from "@/data/site";

// Portrait du hero : cercle néon, anneau en rotation, halo, particules, puis :
// - un seul portrait : affiché directement dans la page (côté serveur), en priorité haute,
//   car c'est l'élément principal de l'accueil → il s'affiche beaucoup plus vite ;
// - plusieurs portraits : un différent à chaque visite, choisi dans le navigateur (PortraitRotator) ;
// - aucun : la silhouette dessinée provisoire.
export function HeroPortrait({ className = "" }: { className?: string }) {
  const single = portraits.length === 1 ? portraits[0] : null;

  return (
    <div className={`relative aspect-square w-full max-w-140 ${className}`}>
      {/* Halo diffus */}
      <div className="absolute inset-[12%] rounded-full bg-accent/6 blur-[80px]" />

      {/* Cercle néon principal — lueur adoucie : trait fin, halo court et discret */}
      <div className="absolute inset-[10%] rounded-full border-[1.5px] border-accent/75 shadow-[0_0_6px_color-mix(in_srgb,var(--color-accent)_45%,transparent),0_0_22px_color-mix(in_srgb,var(--color-accent)_15%,transparent),inset_0_0_6px_color-mix(in_srgb,var(--color-accent)_6%,transparent)]" />

      {/* Anneau pointillé en rotation lente */}
      <div className="animate-spin-slow absolute inset-[4%] rounded-full border border-dashed border-accent/25" />

      {/* Particules */}
      {[
        "left-[8%] top-[30%]",
        "right-[6%] top-[22%]",
        "right-[12%] bottom-[28%]",
        "left-[18%] bottom-[14%]",
      ].map((pos, i) => (
        <span
          key={pos}
          className={`animate-twinkle absolute size-1.5 rounded-full bg-accent shadow-glow-dot ${pos}`}
          style={{ animationDelay: `${i * 0.7}s` }}
        />
      ))}

      {single ? (
        <div className={PORTRAIT_FRAME_CLASS} style={PORTRAIT_FRAME_STYLE}>
          <Image
            src={single.src}
            alt={single.alt}
            width={single.width}
            height={single.height}
            sizes={PORTRAIT_SIZES}
            // Image principale de la page (LCP), déjà présente dans le HTML initial :
            // priorité haute + chargement immédiat (recommandation de Next.js 16, préférée à `preload`)
            loading="eager"
            fetchPriority="high"
            className={PORTRAIT_IMAGE_CLASS}
            style={{ filter: PORTRAIT_FILTERS[portraitStyle] }}
            draggable={false}
          />
        </div>
      ) : portraits.length > 1 ? (
        <PortraitRotator portraits={portraits} variant={portraitStyle} />
      ) : (
        /* Silhouette provisoire : ancrée en bas du bloc, la tête dépasse du cercle par le haut.
           Proportions du SVG 4:5 → largeur 88 % × hauteur 110 % du carré. */
        <Silhouette className="absolute bottom-0 left-[6%] h-[110%] w-[88%]" />
      )}
    </div>
  );
}
