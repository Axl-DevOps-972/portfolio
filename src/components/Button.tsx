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
      className={`group inline-flex h-12 items-center justify-center gap-3 rounded-lg border px-6 text-xs font-semibold uppercase tracking-[0.14em] transition duration-300 ${styles[variant]}`}
    >
      {children}
      {icon && <span className="transition-transform duration-300 group-hover:translate-x-1">{icon}</span>}
    </a>
  );
}
