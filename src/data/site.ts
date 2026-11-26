// Contenu éditable du portfolio : textes, liens et chiffres clés.
// TODO : compléter LinkedIn et l'e-mail de contact
// (un lien laissé vide n'est pas affiché sur le site).

export const site = {
  initials: "AD",
  name: "Axel",
  role: "Développeur web, mobile & IA",
  description:
    "Développeur passionné par le code propre, les interfaces modernes et les expériences utilisateur.",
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
  pitch: "J'aide les entreprises et les startups à créer des produits performants et évolutifs.",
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
