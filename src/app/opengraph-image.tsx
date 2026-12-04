import { ImageResponse } from "next/og";
import { hero, site } from "@/data/site";

// Image d'aperçu affichée quand le lien du site est partagé (LinkedIn, WhatsApp, Messenger, Slack…).
// Générée par du code aux couleurs du site : elle suit automatiquement le titre et le rôle de site.ts.
// Quand le logo sera prêt, il pourra remplacer le texte « KWD97 » en haut à gauche.

export const alt = `${site.pageTitle}`;

// Le moteur de rendu élargit l'espace là où il envisage un retour à la ligne :
// les espaces insécables l'en empêchent (les lignes sont déjà découpées à la main).
const nb = (text: string) => text.replace(/ /g, " ");
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#050506",
          backgroundImage:
            "radial-gradient(circle at 88% 30%, rgba(255,42,42,0.35) 0%, rgba(255,42,42,0) 45%), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 56px 56px, 56px 56px",
          color: "#f4f4f5",
        }}
      >
        {/* Marque */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 800, color: "#ff2a2a", textShadow: "0 0 18px rgba(255,42,42,0.8)" }}>
            {site.initials}
          </div>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#a1a1aa" }}>
            Portfolio
          </div>
        </div>

        {/* Titre */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", width: 72, height: 4, borderRadius: 4, background: "#ff2a2a", boxShadow: "0 0 12px #ff2a2a" }} />
          {/* Deux lignes fixes (comme sur le site) : pas de retour à la ligne automatique */}
          <div style={{ display: "flex", flexDirection: "column", fontSize: 66, lineHeight: 1.15 }}>
            <span>{nb(hero.titleStart)}</span>
            <div style={{ display: "flex", gap: 16 }}>
              <span style={{ color: "#ff2a2a" }}>{nb(hero.highlight)}</span>
              <span>{nb(hero.titleEnd)}</span>
            </div>
          </div>
        </div>

        {/* Signature */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 26 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ fontWeight: 700 }}>Axel Touret</span>
            <span style={{ color: "#a1a1aa", fontSize: 22 }}>{nb(site.role)}</span>
          </div>
          <div style={{ display: "flex", width: 120, height: 120, borderRadius: 999, border: "3px solid #ff2a2a", boxShadow: "0 0 30px rgba(255,42,42,0.6)" }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
