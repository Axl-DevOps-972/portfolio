import { ImageResponse } from "next/og";

// Favicon PROVISOIRE, généré par du code : « K » néon rouge sur fond noir.
// Quand le logo KWD97 sera prêt : supprimer ce fichier (et apple-icon.tsx), puis déposer
// src/app/icon.svg (ou icon.png, carré) et src/app/apple-icon.png (180 × 180, fond plein).
// Next.js génère alors automatiquement les balises de l'onglet.

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#050506",
          borderRadius: 14,
          border: "3px solid #ff2a2a",
          color: "#ff2a2a",
          fontSize: 44,
          fontWeight: 800,
          textShadow: "0 0 10px #ff2a2a",
        }}
      >
        K
      </div>
    ),
    { ...size },
  );
}
