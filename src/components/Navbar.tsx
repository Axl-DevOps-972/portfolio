"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Send, X } from "lucide-react";
import { navLinks, site } from "@/data/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>(navLinks[0].href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top,0px)]">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#accueil"
          className="text-2xl font-extrabold tracking-tight text-accent drop-shadow-[0_0_10px_#ff2a2a99]"
          aria-label="Retour à l'accueil"
        >
          {site.initials}
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setActive(link.href)}
                  className={`relative py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                    isActive ? "text-accent" : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-accent shadow-[0_0_8px_#ff2a2a]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="group hidden items-center gap-3 rounded-lg border border-accent/50 bg-white/[0.03] py-1.5 pl-4 pr-1.5 text-xs font-semibold uppercase tracking-wider backdrop-blur transition hover:border-accent hover:shadow-[0_0_20px_#ff2a2a55] sm:flex"
          >
            Me contacter
            <span className="grid size-8 place-items-center rounded-md border border-white/10 bg-white/5 transition group-hover:bg-accent">
              <Send className="size-4" />
            </span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-lg border border-white/10 bg-white/5 lg:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-4 flex flex-col gap-1 rounded-2xl border border-white/10 bg-surface/95 p-3 backdrop-blur-xl lg:hidden"
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => {
                    setActive(link.href);
                    setOpen(false);
                  }}
                  className={`block rounded-lg px-4 py-3 text-sm uppercase tracking-wider ${
                    active === link.href ? "bg-accent/10 text-accent" : "text-zinc-300"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
