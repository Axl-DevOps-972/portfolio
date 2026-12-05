export function ScrollIndicator({ href = "#a-propos" }: { href?: string }) {
  return (
    <a
      href={href}
      // Le libellé commence par le texte visible (« Scroll ») : indispensable pour la commande vocale
      aria-label="Scroll — faire défiler vers la section suivante"
      className="group flex flex-col items-center gap-2 text-[10px] font-medium uppercase tracking-[0.3em] text-zinc-400 transition hover:text-white"
    >
      Scroll
      <span className="relative h-10 w-px overflow-hidden bg-white/10">
        <span className="animate-scroll-line absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-transparent to-accent" />
      </span>
      <span className="size-1.5 rounded-full bg-accent shadow-glow-dot" />
    </a>
  );
}
