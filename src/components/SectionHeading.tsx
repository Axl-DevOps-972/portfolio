import { Reveal } from "@/components/Reveal";

type SectionHeadingProps = {
  /** Titre principal, affiché en majuscules (ex. « À propos ») */
  title: string;
  /** Phrase d'introduction facultative sous le titre */
  subtitle?: string;
  /** id du titre, à relier à la section via aria-labelledby */
  id?: string;
};

// Titre commun à toutes les sections : centré, en majuscules, souligné d'un trait rouge lumineux
// (repris de la maquette « Portfolio minimal »).
export function SectionHeading({ title, subtitle, id }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 flex flex-col items-center text-center lg:mb-16">
      <h2 id={id} className="text-xl font-semibold uppercase tracking-[0.18em] sm:text-2xl">
        {title}
      </h2>
      <span className="mt-4 block h-0.5 w-12 rounded-full bg-accent shadow-glow-dot" />
      {subtitle && <p className="mt-5 max-w-xl text-pretty text-sm text-muted sm:text-base">{subtitle}</p>}
    </Reveal>
  );
}
