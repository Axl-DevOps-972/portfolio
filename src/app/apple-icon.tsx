import { ImageResponse } from "next/og";

// Icône PROVISOIRE de l'écran d'accueil (iPhone / iPad, quand on « ajoute le site à l'écran d'accueil »).
// Fond plein obligatoire (iOS n'accepte pas la transparence). À remplacer par le logo : voir icon.tsx.

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 50% 40%, #2a0707 0%, #050506 70%)",
          color: "#ff2a2a",
          fontSize: 44,
          fontWeight: 800,
          textShadow: "0 0 18px #ff2a2a",
        }}
      >
        KWD97
      </div>
    ),
    { ...size },
  );
}
