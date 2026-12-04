// Adresse publique du site, utilisée pour les liens absolus (aperçus de liens, plan du site, Google).
// Ordre de priorité :
// 1. NEXT_PUBLIC_SITE_URL si vous la définissez (ex. "https://kwd97.com") ;
// 2. sur Vercel, l'adresse de production fournie automatiquement au moment du build
//    (elle devient votre domaine, ex. kwd97.com, dès qu'il est branché comme domaine de production) ;
// 3. en local : http://localhost:3000.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
