import { PortraitRotator } from "@/components/PortraitRotator";
import { Silhouette } from "@/components/Silhouette";
import { portraitStyle, portraits } from "@/data/site";

// Portrait du hero : cercle néon, anneau en rotation, halo, particules,
// puis vos portraits (un différent à chaque visite) ou, à défaut, la silhouette provisoire.
export function HeroPortrait({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-square w-full max-w-140 ${className}`}>
      {/* Halo diffus */}
      <div className="absolute inset-[12%] rounded-full bg-accent/25 blur-[80px]" />

      {/* Cercle néon principal */}
      <div className="neon-glow absolute inset-[10%] rounded-full border-2 border-accent/90" />

      {/* Anneau pointillé en rotation lente */}
      <div className="animate-spin-slow absolute inset-[4%] rounded-full border border-dashed border-accent/25" />

      {/* Grille radiale à l'intérieur du cercle */}
      <div className="absolute inset-[10%] overflow-hidden rounded-full opacity-40">
        <div className="bg-grid absolute inset-0" />
      </div>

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

      {portraits.length > 0 ? (
        <PortraitRotator portraits={portraits} variant={portraitStyle} />
      ) : (
        /* Silhouette provisoire : ancrée en bas du bloc, la tête dépasse du cercle par le haut.
           Proportions du SVG 4:5 → largeur 88 % × hauteur 110 % du carré. */
        <Silhouette className="absolute bottom-0 left-[6%] h-[110%] w-[88%]" />
      )}
    </div>
  );
}
