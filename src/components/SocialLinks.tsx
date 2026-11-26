import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { site } from "@/data/site";

const { github, linkedin, email } = site.socials;

// Un réseau sans lien renseigné dans site.ts n'est pas affiché.
const links = [
  { label: "GitHub", href: github, Icon: GithubIcon, external: true },
  { label: "LinkedIn", href: linkedin, Icon: LinkedinIcon, external: true },
  { label: "E-mail", href: email && `mailto:${email}`, Icon: Mail, external: false },
].filter((link) => link.href);

export function SocialLinks({ className = "" }: { className?: string }) {
  if (links.length === 0) return null;

  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {links.map(({ label, href, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            className="grid size-10 place-items-center rounded-lg border border-white/10 bg-white/4 text-zinc-300 backdrop-blur transition hover:border-accent/60 hover:text-white hover:shadow-glow-sm"
          >
            <Icon className="size-4.5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
