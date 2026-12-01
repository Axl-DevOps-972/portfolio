import { GithubIcon } from "@/components/icons";
import { Button } from "@/components/Button";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { ScanReveal } from "@/components/ScanReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { TiltCard } from "@/components/TiltCard";
import { projects, site } from "@/data/site";

export function Projects() {
  return (
    <section
      id="projets"
      aria-labelledby="projets-titre"
      className="relative isolate scroll-mt-20 border-t border-line py-20 lg:py-28"
    >
      <div className="absolute right-0 top-1/2 -z-10 size-96 rounded-full bg-accent/8 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="projets-titre" title={projects.title} subtitle={projects.subtitle} />

        {/* Mobile : carrousel horizontal (glisser du doigt), comme les 3 cartes côte à côte de la maquette.
            Dès la tablette : grille de 3 colonnes. Chaque carte apparaît séparément. */}
        <ul
          aria-label="Liste des projets"
          className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 scrollbar-none md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0 lg:gap-6"
        >
          {projects.items.map((project, i) => (
            <li key={`${project.title}-${i}`} className="w-[85%] shrink-0 snap-center md:w-auto">
              {/* Balayage « scanner » à l'apparition + inclinaison et lueur au survol (souris).
                  amount faible : la carte suivante du carrousel mobile doit apparaître
                  dès qu'elle dépasse du bord (indice de glissement). */}
              <ScanReveal delay={i * 0.15} amount={0.05} className="h-full">
                <TiltCard>
                  <ProjectCard project={project} />
                </TiltCard>
              </ScanReveal>
            </li>
          ))}
        </ul>

        {site.socials.github && (
          <Reveal className="mt-12 flex justify-center">
            <Button href={site.socials.github} variant="outline" icon={<GithubIcon className="size-4" />}>
              Voir plus sur GitHub
            </Button>
          </Reveal>
        )}
      </div>
    </section>
  );
}
