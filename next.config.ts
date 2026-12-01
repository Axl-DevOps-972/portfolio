import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Développement uniquement : autorise l'ouverture du site via l'adresse réseau de l'ordinateur
  // (ex. http://192.168.1.16:3000, ou depuis un téléphone sur le même Wi-Fi).
  // Sans cela, Next.js bloque le JavaScript de la page et les éléments animés restent invisibles.
  // Seul le nom d'hôte compte (sans http:// ni port). Redémarrer le serveur après modification.
  // « * » remplace un seul segment : toutes les adresses 192.168.1.x du réseau local sont acceptées,
  // même si la box attribue une autre adresse à l'ordinateur ou pour un téléphone.
  allowedDevOrigins: ["192.168.1.*"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
