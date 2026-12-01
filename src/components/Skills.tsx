import { Palette, PenTool, ShieldCheck, SquareCode, Workflow, type LucideIcon } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcon";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { skills, toolGroups, type SkillServiceIcon, type ToolIcon as ToolIconData } from "@/data/site";

const serviceIcons: Record<SkillServiceIcon, LucideIcon> = {
  design: PenTool,
  security: ShieldCheck,
  devops: Workflow,
};

const genericIcons = { code: SquareCode, palette: Palette };

// Icône d'un outil : logo officiel, abréviation (Adobe) ou icône générique
function ToolIcon({ icon }: { icon: ToolIconData }) {
  if ("logo" in icon) return <BrandIcon name={icon.logo} className="size-6" />;
  if ("monogram" in icon) {
    return (
      <span aria-hidden="true" className="text-base font-bold tracking-tight">
        {icon.monogram}
      </span>
    );
  }
  const Icon = genericIcons[icon.generic];
  return <Icon className="size-6" aria-hidden="true" />;
}

// Sous-titre d'un bloc : petit trait rouge + libellé en majuscules (maquette « Portfolio minimal »)
function BlockTitle({ children }: { children: string }) {
  return (
    <Reveal className="mb-8 flex items-center gap-4">
      <span className="h-0.5 w-8 rounded-full bg-accent shadow-glow-dot" />
      <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-200">{children}</h3>
    </Reveal>
  );
}

export function Skills() {
  return (
    <section
      id="competences"
      aria-labelledby="competences-titre"
      className="relative isolate scroll-mt-20 border-t border-line py-20 lg:py-28"
    >
      {/* Lueur rouge discrète à gauche */}
      <div className="absolute -left-32 top-1/4 -z-10 size-96 rounded-full bg-accent/8 blur-[120px]" />

      <div className="mx-auto max-w-7xl space-y-20 px-5 sm:px-8 lg:space-y-24">
        <div>
          <SectionHeading id="competences-titre" title="Compétences" subtitle={skills.subtitle} />

          {/* Outils */}
          <BlockTitle>Mes outils</BlockTitle>
          {/* Une ligne par catégorie : libellé à gauche (desktop) ou au-dessus (mobile), outils à droite */}
          <div className="border-t border-line">
            {toolGroups.map((group, g) => (
              <Reveal
                key={group.label}
                delay={g * 0.08}
                className="grid gap-5 border-b border-line py-6 sm:grid-cols-[10rem_1fr] sm:items-center sm:gap-8"
              >
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{group.label}</h4>
                {/* Largeurs calculées pour que les 5 outils Adobe tiennent sur une ligne dès 360 px */}
                <ul className="flex flex-wrap gap-x-2 gap-y-5 min-[390px]:gap-x-3 sm:gap-x-6">
                  {group.tools.map((tool) => (
                    <li key={tool.name} className="group flex w-14 flex-col items-center text-center sm:w-16">
                      <span className="grid size-12 place-items-center rounded-full border border-accent/40 bg-accent/5 text-accent shadow-glow-sm transition duration-300 group-hover:border-accent group-hover:shadow-glow sm:size-14">
                        <ToolIcon icon={tool.icon} />
                      </span>
                      <span className="mt-2.5 text-[11px] leading-tight text-zinc-300 sm:text-xs">{tool.name}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Ce que je fais */}
        <div>
          <BlockTitle>Ce que je fais</BlockTitle>
          {/* 3 domaines : empilés sur mobile, 3 colonnes dès la tablette */}
          <ul className="grid gap-4 md:grid-cols-3">
            {skills.services.map((service, i) => {
              const Icon = serviceIcons[service.icon];
              return (
                <li key={service.title}>
                  <Reveal delay={i * 0.1} className="neon-card h-full p-5 sm:p-6">
                    <span className="grid size-11 place-items-center rounded-lg border border-accent/40 bg-accent/10 text-accent shadow-glow-sm">
                      <Icon className="size-5" />
                    </span>
                    <h4 className="mt-5 font-semibold text-balance">{service.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{service.text}</p>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
