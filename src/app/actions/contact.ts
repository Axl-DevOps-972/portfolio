"use server";

import { contact } from "@/data/site";

// Envoi du formulaire de contact par e-mail, via l'API de Resend (https://resend.com).
//
// Variables d'environnement (à définir dans .env.local en local, et dans Vercel → Settings
// → Environment Variables en production). Jamais dans le code : la clé est secrète.
// - RESEND_API_KEY      : clé d'API Resend (obligatoire)
// - CONTACT_TO_EMAIL    : adresse qui reçoit les demandes (obligatoire)
// - CONTACT_FROM_EMAIL  : expéditeur. Par défaut l'adresse de test de Resend, qui n'envoie
//                         qu'à l'adresse du compte Resend. Pour la production, utiliser une
//                         adresse d'un domaine vérifié dans Resend (ex. "Portfolio <contact@mondomaine.fr>").

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; reason: "invalid" | "not-configured" | "send-failed"; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_FILL_TIME_MS = 3000; // un humain met plus de 3 s à remplir 3 étapes

function field(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Anti-robots : champ piège invisible (rempli = robot) et formulaire rempli trop vite.
  // On répond « succès » pour ne pas indiquer au robot qu'il a été détecté.
  const startedAt = Number(field(formData, "startedAt"));
  if (field(formData, "website") || !startedAt || Date.now() - startedAt < MIN_FILL_TIME_MS) {
    return { status: "success" };
  }

  // Validation côté serveur : une requête peut être envoyée sans passer par le formulaire.
  const type = field(formData, "type");
  const name = field(formData, "name");
  const email = field(formData, "email");
  const message = field(formData, "message");
  const projectType = contact.projectTypes.find((t) => t.value === type);

  if (!projectType || name.length < 2 || name.length > 80 || !EMAIL_RE.test(email) || email.length > 120 || message.length < 10 || message.length > 2000) {
    return { status: "error", reason: "invalid", message: "Certains champs sont invalides. Vérifiez le formulaire et réessayez." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return { status: "error", reason: "not-configured", message: "Le formulaire n'est pas encore activé." };
  }
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio KWD97 <onboarding@resend.dev>";

  // E-mail en texte brut : aucun risque d'injection HTML avec le contenu saisi par le visiteur.
  const text = [
    "Nouvelle demande depuis le portfolio",
    "",
    `Projet  : ${projectType.label}`,
    `Nom     : ${name}`,
    `E-mail  : ${email}`,
    "",
    "Message :",
    message,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email, // « Répondre » dans votre messagerie écrit directement au visiteur
        subject: `[Portfolio] ${projectType.label} — ${name}`,
        text,
      }),
    });
    if (!response.ok) {
      console.error("Resend :", response.status, await response.text());
      return { status: "error", reason: "send-failed", message: "L'envoi a échoué. Réessayez dans quelques instants." };
    }
  } catch (error) {
    console.error("Resend :", error);
    return { status: "error", reason: "send-failed", message: "L'envoi a échoué. Réessayez dans quelques instants." };
  }

  return { status: "success" };
}
