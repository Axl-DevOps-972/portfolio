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
    "Designer UI/UX et développeur, j'accompagne vos projets de A à Z : comprendre les usages, dessiner avec justesse et coder proprement.",
  // Résumé affiché par Google sous le titre du site : 160 caractères maximum
  metaDescription:
    "Designer UI/UX et développeur web, mobile & IA : des interfaces soignées et un code propre, de la conception à la mise en ligne.",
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

// Section « À propos »
// Titre et 1er paragraphe : votre texte (retouché). Paragraphes 2 et 3 : encore PROVISOIRES.
export const about = {
  title: "Entre design et développement",
  paragraphs: [
    "J'ai choisi de ne pas choisir entre l'esthétique et la technique. Formé au design d'interface (UI/UX) et à la conception d'applications (CDA), j'aime d'abord comprendre comment les gens utiliseront un outil, pour ensuite le dessiner et le construire de A à Z.",
    "Mon exigence : un code propre, lisible et pensé pour durer. J'utilise l'IA comme un outil au service de la qualité, jamais comme un raccourci.",
    "Site web, application mobile ou outil intégrant l'IA : je vous accompagne de l'idée à la mise en ligne.",
  ],
  // Petites étiquettes affichées sous le texte
  tags: ["Design UI/UX", "Développement (CDA)", "Intelligence artificielle"],
  // Lien vers votre CV (ex. "/cv-axel.pdf" placé dans le dossier public/). Vide = bouton masqué.
  cvUrl: "",
  values: [
    {
      icon: "quality",
      title: "Un travail propre",
      text: "Des interfaces soignées et un code lisible, maintenable et pensé pour durer.",
    },
    {
      icon: "thinking",
      title: "La réflexion d'abord",
      text: "Comprendre les besoins et les usages avant de dessiner la moindre interface.",
    },
    {
      icon: "journey",
      title: "Un seul interlocuteur",
      text: "De la maquette à la mise en ligne, une seule personne suit votre projet du début à la fin.",
    },
  ],
} as const;

export type AboutValueIcon = (typeof about.values)[number]["icon"];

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
