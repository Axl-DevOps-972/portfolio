"use client";

import { startTransition, useActionState, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Globe, Loader2, MessageSquare, PenTool, Send, Smartphone, type LucideIcon } from "lucide-react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { contact, site, type ProjectTypeIcon } from "@/data/site";

const typeIcons: Record<ProjectTypeIcon, LucideIcon> = {
  web: Globe,
  mobile: Smartphone,
  design: PenTool,
  other: MessageSquare,
};

type Values = { type: string; name: string; email: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = { type: "", name: "", email: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LAST_STEP = contact.steps.length - 1;

// Vérifie les champs de l'étape en cours (le serveur revalide tout à l'envoi)
function validate(step: number, v: Values): Errors {
  const errors: Errors = {};
  if (step === 0 && !v.type) errors.type = "Choisissez le type de projet.";
  if (step === 1) {
    if (v.name.trim().length < 2) errors.name = "Indiquez votre nom (2 caractères minimum).";
    if (!EMAIL_RE.test(v.email.trim())) errors.email = "Indiquez une adresse e-mail valide.";
  }
  if (step === 2 && v.message.trim().length < 10) errors.message = "Votre message doit faire au moins 10 caractères.";
  return errors;
}

// Lien « mailto: » avec objet et message pré-remplis à partir des 3 étapes du formulaire
function buildMailto(to: string, v: Values, typeLabel = "Contact") {
  const subject = `[Portfolio] ${typeLabel} — ${v.name}`;
  const body = [`Projet : ${typeLabel}`, `Nom : ${v.name}`, `E-mail : ${v.email}`, "", v.message].join("\n");
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const inputClass =
  "h-12 w-full rounded-xl border border-white/10 bg-surface px-4 text-[15px] text-zinc-100 placeholder:text-zinc-500 transition focus:border-accent focus:shadow-glow-sm focus:outline-none aria-[invalid=true]:border-accent/70";

// « Envoyer un autre message » recrée le formulaire à neuf (nouvelle clé = état remis à zéro)
export function ContactForm() {
  const [instance, setInstance] = useState(0);
  return <StepForm key={instance} onReset={() => setInstance((n) => n + 1)} />;
}

function StepForm({ onReset }: { onReset: () => void }) {
  const [state, formAction, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [honeypot, setHoneypot] = useState("");
  // Heure de la première saisie (anti-robots : un humain met plus de 3 s à remplir le formulaire).
  // Lue dans un gestionnaire d'événement, jamais au rendu : la page est pré-générée par Next.js,
  // une heure lue au rendu serait figée au moment de la génération.
  const startedAt = useRef<number | null>(null);

  // Après un changement d'étape, le focus passe sur le titre de la nouvelle étape
  // (clavier, lecteurs d'écran). Jamais au chargement de la page.
  const focusNextHeading = useRef(false);
  const headingRef = (el: HTMLHeadingElement | null) => {
    if (el && focusNextHeading.current) {
      focusNextHeading.current = false;
      el.focus();
    }
  };

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    startedAt.current ??= Date.now();
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function goTo(next: number) {
    focusNextHeading.current = true;
    setDirection(next > step ? 1 : -1);
    setStep(next);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const stepErrors = validate(step, values);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) return;
    if (step < LAST_STEP) return goTo(step + 1);

    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => formData.set(key, value));
    formData.set("website", honeypot);
    formData.set("startedAt", String(startedAt.current ?? Date.now()));
    startTransition(() => formAction(formData));
  }

  const selectedType = contact.projectTypes.find((t) => t.value === values.type);

  // Écran de confirmation
  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-center gap-5 px-6 py-14 text-center">
        <span className="grid size-16 place-items-center rounded-full border border-accent/50 bg-accent/10 text-accent shadow-glow">
          <Check className="size-7" />
        </span>
        <h3 className="text-2xl font-semibold">Message envoyé&nbsp;!</h3>
        <p className="max-w-sm text-sm leading-relaxed text-muted">
          Merci {values.name.split(" ")[0]}, votre demande a bien été transmise. Je vous réponds dans les plus brefs délais à {values.email}.
        </p>
        <button type="button" onClick={onReset} className="mt-2 text-sm font-medium text-accent underline-offset-4 hover:underline">
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8 p-6 sm:p-10">
      {/* Progression */}
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between text-xs">
          <span className="font-semibold uppercase tracking-[0.16em] text-accent">
            Étape {step + 1} sur {contact.steps.length}
          </span>
          <span className="text-muted">{contact.steps[step]}</span>
        </div>
        <div className="grid grid-cols-3 gap-2" aria-hidden="true">
          {contact.steps.map((label, i) => (
            <span
              key={label}
              className={`h-1 rounded-full transition-colors duration-500 ${i <= step ? "bg-accent shadow-glow-dot" : "bg-white/10"}`}
            />
          ))}
        </div>
      </div>

      {/* Champ piège anti-robots : invisible et ignoré par les humains */}
      <div aria-hidden="true" className="absolute left-[-9999px] size-px overflow-hidden">
        <label htmlFor="contact-website">Ne pas remplir</label>
        <input id="contact-website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div className="min-h-80">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            initial={{ opacity: 0, x: direction * 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -32 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {step === 0 && (
              <fieldset className="flex flex-col gap-6" aria-describedby={errors.type ? "err-type" : undefined}>
                <legend className="contents">
                  <h3 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold tracking-tight outline-none sm:text-3xl">
                    Quel est votre projet&nbsp;?
                  </h3>
                </legend>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {contact.projectTypes.map((t) => {
                    const Icon = typeIcons[t.icon];
                    const checked = values.type === t.value;
                    return (
                      <label
                        key={t.value}
                        className={`flex cursor-pointer flex-col gap-4 rounded-xl border p-4 transition sm:p-5 has-focus-visible:ring-2 has-focus-visible:ring-accent ${
                          checked ? "border-accent bg-accent/10 shadow-glow" : "border-white/10 bg-white/3 hover:border-accent/50"
                        }`}
                      >
                        <span className="flex items-center justify-between">
                          <Icon className={`size-6 ${checked ? "text-accent" : "text-muted"}`} aria-hidden="true" />
                          <input
                            type="radio"
                            name="type"
                            value={t.value}
                            checked={checked}
                            onChange={() => update("type", t.value)}
                            className="size-4 accent-accent"
                          />
                        </span>
                        <span className="text-sm font-semibold sm:text-base">{t.label}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.type && <p id="err-type" role="alert" className="text-sm text-accent">{errors.type}</p>}
              </fieldset>
            )}

            {step === 1 && (
              <div className="flex flex-col gap-6">
                <h3 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold tracking-tight outline-none sm:text-3xl">
                  Comment vous joindre&nbsp;?
                </h3>
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-name" className="text-sm font-medium text-zinc-300">Nom</label>
                  <input
                    id="contact-name"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Votre nom"
                    maxLength={80}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "err-name" : undefined}
                    className={inputClass}
                  />
                  {errors.name && <p id="err-name" role="alert" className="text-sm text-accent">{errors.name}</p>}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-email" className="text-sm font-medium text-zinc-300">E-mail</label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="vous@exemple.com"
                    maxLength={120}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "err-email" : undefined}
                    className={inputClass}
                  />
                  {errors.email && <p id="err-email" role="alert" className="text-sm text-accent">{errors.email}</p>}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-6">
                <h3 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold tracking-tight outline-none sm:text-3xl">
                  Parlez-moi de votre projet
                </h3>
                {selectedType && (
                  <p className="-mt-2 text-sm text-muted">
                    {selectedType.label} · {values.name} · {values.email}
                  </p>
                )}
                <div className="flex flex-col gap-2">
                  <div className="flex items-baseline justify-between">
                    <label htmlFor="contact-message" className="text-sm font-medium text-zinc-300">Message</label>
                    <span className="text-xs tabular-nums text-muted">{values.message.length} / 2000</span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={7}
                    value={values.message}
                    onChange={(e) => update("message", e.target.value)}
                    placeholder="Votre besoin, vos objectifs, vos délais…"
                    maxLength={2000}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "err-message" : undefined}
                    className={`${inputClass} h-auto resize-none py-3 leading-relaxed`}
                  />
                  {errors.message && <p id="err-message" role="alert" className="text-sm text-accent">{errors.message}</p>}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Solution d'attente tant que l'envoi direct (Resend) n'est pas configuré :
          le message est pré-rédigé dans la messagerie du visiteur, il n'a plus qu'à l'envoyer. */}
      {state.status === "error" && state.reason === "not-configured" && site.socials.email ? (
        <div role="alert" className="flex flex-col gap-3 rounded-xl border border-accent/40 bg-accent/10 px-4 py-4 text-sm text-zinc-200">
          <p>L&apos;envoi direct n&apos;est pas encore disponible. Votre message est prêt&nbsp;: ouvrez-le dans votre messagerie pour l&apos;envoyer.</p>
          <a
            href={buildMailto(site.socials.email, values, selectedType?.label)}
            className="inline-flex h-11 w-fit items-center gap-2 rounded-lg border border-accent/60 bg-accent/15 px-4 font-semibold text-white transition hover:bg-accent/25"
          >
            <Send className="size-4" /> Ouvrir ma messagerie
          </a>
        </div>
      ) : (
        state.status === "error" && (
          <div role="alert" className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-zinc-200">
            {state.message}
          </div>
        )
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between gap-4">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/15 px-5 text-sm font-medium text-zinc-300 transition hover:border-white/30 hover:text-white"
          >
            <ArrowLeft className="size-4" /> Retour
          </button>
        ) : (
          <span />
        )}
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 items-center gap-2 rounded-lg border border-accent/60 bg-linear-to-b from-accent to-accent-strong px-6 text-sm font-semibold text-white shadow-glow transition hover:shadow-glow-lg disabled:opacity-60"
        >
          {step < LAST_STEP ? (
            <>Continuer <ArrowRight className="size-4" /></>
          ) : pending ? (
            <>Envoi… <Loader2 className="size-4 animate-spin" /></>
          ) : (
            <>Envoyer <Send className="size-4" /></>
          )}
        </button>
      </div>
    </form>
  );
}
