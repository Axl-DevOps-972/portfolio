import Image from "next/image";
import { ArrowUpRight, ExternalLink, Globe, Hourglass, PenTool, Smartphone } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import type { Project } from "@/data/site";

const categoryIcons = { Web: Globe, Mobile: Smartphone, Design: PenTool };

// Visuel du projet : image si fournie, sinon visuel néon généré (grille + halo + icône de catégorie)
function ProjectVisual({ project }: { project: Project }) {
  const Icon = project.upcoming ? Hourglass : categoryIcons[project.category];

  return (
    <div className="relative aspect-16/10 overflow-hidden rounded-t-xl border-b border-line bg-surface">
      {project.image ? (
        <Image
          src={project.image}
          alt={`Aperçu du projet ${project.title}`}
          fill
          sizes="(min-width: 768px) 33vw, 85vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      ) : (
        <>
          <div className="bg-grid absolute inset-0 opacity-60" />
          <div className="absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl transition duration-500 group-hover:bg-accent/35" />
          <div className="absolute inset-0 grid place-items-center">
            <span className="grid size-16 place-items-center rounded-full border border-accent/50 bg-ink/60 text-accent shadow-glow">
              <Icon className="size-7" aria-hidden="true" />
            </span>
          </div>
        </>
      )}
      {/* Catégorie (ou « Bientôt » pour un emplacement réservé) */}
      <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-ink/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-300 backdrop-blur">
        {project.upcoming ? "Bientôt" : project.category}
      </span>
      {/* Projet en cours de développement : badge avec point lumineux qui pulse */}
      {project.inProgress && (
        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-ink/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent backdrop-blur">
          <span className="size-1.5 animate-pulse rounded-full bg-accent shadow-glow-dot" />
          En cours
        </span>
      )}
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const { demo, code } = project.links ?? {};
  // Lien principal (flèche du titre) : le site en ligne en priorité, sinon le code
  const mainLink = demo || code;

  return (
    <article
      className={`group flex h-full flex-col ${
        project.upcoming
          ? "rounded-xl border border-dashed border-accent/25 bg-white/2"
          : "neon-card"
      }`}
    >
      <ProjectVisual project={project} />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className={`font-semibold ${project.upcoming ? "text-zinc-400" : ""}`}>{project.title}</h3>
          {mainLink && (
            <a
              href={mainLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ouvrir le projet ${project.title}`}
              className="grid size-8 shrink-0 place-items-center rounded-full border border-accent/40 text-accent transition hover:bg-accent hover:text-white"
            >
              <ArrowUpRight className="size-4" />
            </a>
          )}
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

        {project.tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-md border border-white/10 bg-white/4 px-2 py-1 text-[11px] text-zinc-300">
                {tag}
              </li>
            ))}
          </ul>
        )}

        {(demo || code) && (
          <div className="mt-5 flex gap-4 border-t border-line pt-4 text-xs font-medium">
            {demo && (
              <a href={demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-zinc-300 transition hover:text-accent">
                <ExternalLink className="size-3.5" /> Voir le site
              </a>
            )}
            {code && (
              <a href={code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-zinc-300 transition hover:text-accent">
                <GithubIcon className="size-3.5" /> Code source
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
