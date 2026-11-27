import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  icon?: ReactNode;
};

const styles = {
  primary:
    "border-accent/60 bg-linear-to-b from-accent to-accent-strong text-white shadow-glow hover:shadow-glow-lg",
  outline:
    "border-white/15 bg-white/3 text-white backdrop-blur hover:border-accent/60 hover:shadow-glow-sm",
};

export function Button({ href, children, variant = "primary", icon }: ButtonProps) {
  return (
    <a
      href={href}
      // Compact sur mobile (les deux boutons tiennent côte à côte), taille normale dès 640 px
      className={`group inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-4 text-[11px] font-semibold uppercase tracking-[0.12em] transition duration-300 sm:h-12 sm:gap-3 sm:px-6 sm:text-xs sm:tracking-[0.14em] ${styles[variant]}`}
    >
      {children}
      {icon && (
        <span className="hidden transition-transform duration-300 group-hover:translate-x-1 sm:inline">
          {icon}
        </span>
      )}
    </a>
  );
}
