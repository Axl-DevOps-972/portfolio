import { Reveal } from "@/components/Reveal";
import { SocialLinks } from "@/components/SocialLinks";
import { footer, navLinks, site } from "@/data/site";

// Pied de page centré (maquette « Portfolio minimal ») : logo, liens du menu, réseaux, copyright.
export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-line">
      {/* Liseré lumineux sur le bord haut + halo rouge discret */}
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/60 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -z-10 h-40 w-2/3 -translate-x-1/2 rounded-full bg-accent/10 blur-[100px]" />

      <Reveal className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 py-14 text-center sm:px-8">
        <div className="flex flex-col items-center gap-3">
          <a
            href="#accueil"
            aria-label="Retour à l'accueil"
            className="text-2xl font-extrabold tracking-tight text-accent drop-shadow-glow"
          >
            {site.initials}
          </a>
          <p className="text-xs uppercase tracking-[0.18em] text-muted">{site.role}</p>
        </div>

        <nav aria-label="Pied de page">
          <ul className="flex flex-wrap justify-center gap-x-7 gap-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <SocialLinks />

        <div className="flex w-full flex-col items-center gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>{footer.copyright}</p>
          <p>{footer.credit}</p>
        </div>
      </Reveal>
    </footer>
  );
}
