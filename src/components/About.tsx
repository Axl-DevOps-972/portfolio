import { Download, Lightbulb, Route, Sparkles, type LucideIcon } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { about, type AboutValueIcon } from "@/data/site";

const icons: Record<AboutValueIcon, LucideIcon> = {
  quality: Sparkles,
  thinking: Lightbulb,
  journey: Route,
};

export function About() {
  return (
    <section
      id="a-propos"
      aria-labelledby="a-propos-titre"
      className="relative isolate scroll-mt-20 border-t border-line py-20 lg:py-28"
    >
      {/* Lueur rouge discrète derrière les cartes */}
      <div className="absolute right-0 top-1/3 -z-10 size-96 rounded-full bg-accent/8 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="a-propos-titre" title="À propos" />

        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          {/* Présentation */}
          <Reveal from="left">
            <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">
              {about.title}
            </h3>
            <span className="mt-4 block h-0.5 w-10 rounded-full bg-accent shadow-glow-dot" />

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-pretty text-zinc-300">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-8 flex flex-wrap gap-2">
              {about.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-accent/30 bg-accent/5 px-3.5 py-1.5 text-xs font-medium text-zinc-200"
                >
                  {tag}
                </li>
              ))}
            </ul>

            {about.cvUrl && (
              <div className="mt-9">
                <Button href={about.cvUrl} variant="outline" icon={<Download className="size-4" />}>
                  Télécharger mon CV
                </Button>
              </div>
            )}
          </Reveal>

          {/* Valeurs */}
          <ul className="grid gap-4">
            {about.values.map((value, i) => {
              const Icon = icons[value.icon];
              return (
                <li key={value.title}>
                  <Reveal from="right" delay={0.1 + i * 0.12} className="neon-card flex items-start gap-4 p-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-accent/40 bg-accent/10 text-accent shadow-glow-sm">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h4 className="font-semibold">{value.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{value.text}</p>
                    </div>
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
