// Contenu éditable du portfolio : textes, liens et chiffres clés.
// TODO : compléter LinkedIn et l'e-mail de contact
// (un lien laissé vide n'est pas affiché sur le site).

export const site = {
  initials: "KWD97",
  name: "Axel",
  role: "Designer UI/UX, Développeur web, mobile & IA",
  description:
    "Je crois au travail numérique bien fait, propre et réfléchi. À la croisée du design d'interface (UI/UX) et de l'ingénierie logicielle (CDA), j'accompagne les projets de A à Z en prenant le temps de comprendre les usages, de dessiner avec justesse et de coder proprement — avec l'appui de l'IA pour ne rien laisser au hasard.",
  // Version courte de la description, affichée sur mobile (3 lignes environ)
  descriptionShort:
    "Designer UI/UX et développeur, j'accompagne vos projets de A à Z : comprendre les usages, dessiner avec justesse et coder proprement.",
  // Résumé affiché par Google sous le titre du site : 160 caractères maximum
  metaDescription:
    "Designer UI/UX et développeur web, mobile & IA : des interfaces soignées et un code propre, de la conception à la mise en ligne.",
  socials: {
    github: "https://github.com/Axl-DevOps-972",
    linkedin: "", // ex. "https://www.linkedin.com/in/votre-profil"
    email: "", // adresse seule, ex. "contact@exemple.com"
  },
};

// Titre du hero : « titleStart » + « highlight » (en rouge) + « titleEnd »
export const hero = {
  titleStart: "Je transforme des idées en",
  highlight: "solutions digitales",
  titleEnd: "performantes.",
  // Phrase facultative ajoutée après la description dans le hero (laisser vide pour ne rien ajouter)
  pitch: "",
};

export const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "À propos", href: "#a-propos" },
  { label: "Compétences", href: "#competences" },
  { label: "Projets", href: "#projets" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
] as const;

export const stats = [
  { value: 15, suffix: "+", label: "Projets réalisés", icon: "projects" },
  { value: 3, suffix: "+", label: "Années d'expérience", icon: "experience" },
  { value: 10, suffix: "+", label: "Clients satisfaits", icon: "clients" },
  { value: 100, suffix: "%", label: "Passionné", icon: "passion" },
] as const;

export type StatIcon = (typeof stats)[number]["icon"];
