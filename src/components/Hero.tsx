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
      {/* Fond : grille + lueurs rouges */}
      <div className="bg-grid absolute inset-0 -z-10" />
      <div className="absolute -right-40 top-1/4 -z-10 size-130 rounded-full bg-accent/10 blur-[140px]" />
      <div className="absolute -left-40 bottom-0 -z-10 size-105 rounded-full bg-accent/5 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[1.15fr_1fr_0.7fr] lg:gap-6">
        {/* Colonne texte */}
        <div className="animate-fade-up relative z-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400">
            {site.role}
          </p>
          {/* text-balance équilibre les lignes ; le passage en rouge ne se coupe jamais */}
          <h1 className="mt-5 text-4xl font-medium leading-[1.12] tracking-tight text-balance sm:text-5xl lg:text-[2.6rem] xl:text-[2.85rem]">
            {hero.titleStart}{" "}
            <span className="whitespace-nowrap text-accent drop-shadow-glow">{hero.highlight}</span>{" "}
            {hero.titleEnd}
          </h1>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-pretty text-zinc-300">
            {site.description}
            {hero.pitch && ` ${hero.pitch}`}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="#projets" icon={<ArrowRight className="size-4" />}>
              Voir mes projets
            </Button>
            <Button href="#contact" variant="outline">
              Me contacter
            </Button>
          </div>

          <SocialLinks className="mt-10" />
        </div>

        {/* Portrait */}
        <div className="animate-fade-in flex justify-center [animation-delay:150ms]">
          <HeroPortrait />
        </div>

        {/* Chiffres clés */}
        <div className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-1 lg:gap-4">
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
