import { ArrowRight } from "lucide-react";
import { Button } from "@/components/Button";
import { HeroPortrait } from "@/components/HeroPortrait";
import { ScrollIndicator } from "@/components/ScrollIndicator";
import { SocialLinks } from "@/components/SocialLinks";
import { StatCard } from "@/components/StatCard";
import { hero, site, stats } from "@/data/site";

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative isolate flex min-h-svh flex-col overflow-hidden pt-20"
    >
      {/* Fond : lueurs rouges diffuses (sans quadrillage) */}
      <div className="absolute -right-40 top-1/4 -z-10 size-130 rounded-full bg-accent/10 blur-[140px]" />
      <div className="absolute -left-40 bottom-0 -z-10 size-105 rounded-full bg-accent/5 blur-[120px]" />

      {/* Mobile : voile sombre à gauche pour garder le texte lisible sur le portrait */}
      {/* pointer-events-none : purement décoratif, ne doit pas intercepter les clics (bouton « Scroll ») */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-ink via-ink/70 to-transparent lg:hidden" />

      <div className="mx-auto grid w-full max-w-7xl flex-1 content-between gap-12 px-5 py-10 sm:px-8 lg:grid-cols-[1.15fr_1fr_0.7fr] lg:content-center lg:items-start lg:gap-6 lg:py-12">
        {/* Colonne texte */}
        <div className="animate-fade-up relative z-10">
          {/* Petit trait rouge au-dessus du rôle (mobile, comme la maquette « Portfolio minimal ») */}
          <span className="mb-5 block h-0.5 w-10 rounded-full bg-accent lg:hidden" />
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400">
            {site.role}
          </p>
          {/* text-balance équilibre les lignes ; le passage en rouge ne se coupe jamais */}
          <h1 className="mt-5 text-4xl font-medium leading-[1.12] tracking-tight text-balance sm:text-5xl lg:text-[2.6rem] xl:text-[2.85rem]">
            {hero.titleStart}{" "}
            <span className="whitespace-nowrap text-accent">{hero.highlight}</span>{" "}
            {hero.titleEnd}
          </h1>
          {/* Description courte sur mobile, complète sur desktop */}
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-pretty text-zinc-300 lg:hidden">
            {site.descriptionShort}
          </p>
          <p className="mt-6 hidden max-w-lg text-[15px] leading-relaxed text-pretty text-zinc-300 lg:block">
            {site.description}
            {hero.pitch && ` ${hero.pitch}`}
          </p>

          <div className="mt-8 flex flex-wrap gap-3 sm:gap-4 lg:mt-9">
            <Button href="#projets" icon={<ArrowRight className="size-4" />}>
              Voir mes projets
            </Button>
            <Button href="#contact" variant="outline">
              Me contacter
            </Button>
          </div>

          <SocialLinks className="mt-8 lg:mt-10" />
        </div>

        {/* Portrait : UN SEUL élément (une seule image téléchargée), placé selon l'écran.
            - Mobile : en fond à droite, derrière le texte et sous le voile sombre (-z-5),
              comme la maquette « Portfolio minimal ».
            - Desktop (lg) : colonne centrale de la grille, calée en haut comme le texte ;
              lg:mt-6 aligne le haut de la tête sur le haut des lettres de « Je transforme »
              (alignement mesuré : à ajuster si la taille du titre ou le cadrage des silhouettes change). */}
        <div className="pointer-events-none absolute right-[-30%] top-16 -z-5 w-[95%] opacity-70 sm:right-[-12%] sm:w-[65%] lg:pointer-events-auto lg:static lg:z-auto lg:mt-6 lg:flex lg:w-auto lg:justify-center lg:opacity-100">
          {/* Pas d'animation d'entrée : la silhouette est l'élément principal de la page (LCP),
              elle doit être visible immédiatement (un fondu retarde son affichage sur mobile) */}
          <div className="flex w-full justify-center">
            <HeroPortrait />
          </div>
        </div>

        {/* Chiffres clés : ligne de 4 compacte sur mobile, colonne de cartes sur desktop (centrée verticalement) */}
        <div className="relative z-10 grid grid-cols-4 gap-2 border-t border-line pt-6 sm:gap-4 lg:grid-cols-1 lg:self-center lg:border-0 lg:pt-0">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} {...stat} index={i} />
          ))}
        </div>
      </div>

      <div className="flex justify-center pb-8">
        <ScrollIndicator />
      </div>
    </section>
  );
}
