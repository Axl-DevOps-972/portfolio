// Contenu éditable du portfolio : textes, liens et chiffres clés.
// (un lien laissé vide n'est pas affiché sur le site).
import type { BrandIconName } from "@/components/BrandIcon";

// Année en cours : À METTRE À JOUR CHAQUE JANVIER.
// Elle sert au copyright du pied de page et au calcul des années d'expérience.
// (Écrite en dur : une date calculée à l'affichage serait figée au moment où Next.js pré-génère la page.)
export const CURRENT_YEAR = 2026;
// Début de votre pratique du design / développement
const START_YEAR = 2017;

// Icône d'un outil, au choix :
// - { logo: "react" }   → logo officiel (liste dans components/BrandIcon.tsx)
// - { monogram: "Ps" }  → abréviation dans le cercle (style des icônes Adobe)
// - { generic: "code" } → icône générique ("code" ou "palette") quand le logo n'existe pas
export type ToolIcon = { logo: BrandIconName } | { monogram: string } | { generic: "code" | "palette" };
export type ToolGroup = { label: string; tools: { name: string; icon: ToolIcon }[] };

export const site = {
  initials: "KWD97",
  name: "Axel",
  // Titre de la page : onglet du navigateur, résultats Google, favoris, aperçus de liens partagés.
  // Moins de 60 caractères environ (Google coupe au-delà).
  pageTitle: "Axel Touret · KWD97 — Designer UI/UX & Développeur",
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
    linkedin: "https://www.linkedin.com/in/axel-touret",
    email: "a.touret@kwd97.com", // adresse publique (visible sur le site et sur GitHub)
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
// Textes validés le 01/12/2026.
export const about = {
  title: "Entre design et développement",
  paragraphs: [
    "J'ai choisi de ne pas choisir entre l'esthétique et la technique. Formé au design d'interface (UI/UX) et à la conception d'applications (CDA), j'aime d'abord comprendre comment les gens utiliseront un outil, pour ensuite le dessiner et le construire de A à Z.",
    "Mon exigence : un code propre, lisible et pensé pour durer. J'utilise l'IA comme un outil au service de la qualité, jamais comme un raccourci.",
    "Site web, application mobile ou outil intégrant l'IA : je vous accompagne de l'idée à la mise en ligne.",
    "Des expériences en Martinique et à l'étranger.",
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

// Outils réellement utilisés, regroupés par catégorie (section « Compétences »)
export const toolGroups: ToolGroup[] = [
  {
    label: "Suite Adobe",
    tools: [
      { name: "Photoshop", icon: { monogram: "Ps" } },
      { name: "Illustrator", icon: { monogram: "Ai" } },
      { name: "InDesign", icon: { monogram: "Id" } },
      { name: "XD", icon: { monogram: "Xd" } },
      { name: "Animate", icon: { monogram: "An" } },
    ],
  },
  {
    label: "Design",
    tools: [
      { name: "Figma", icon: { logo: "figma" } },
      { name: "Canva", icon: { generic: "palette" } },
    ],
  },
  {
    label: "Frameworks",
    tools: [
      { name: "React", icon: { logo: "react" } },
      { name: "Laravel", icon: { logo: "laravel" } },
    ],
  },
  {
    label: "Langages",
    tools: [
      { name: "HTML5", icon: { logo: "html5" } },
      { name: "CSS3", icon: { logo: "css" } },
      { name: "Kotlin", icon: { logo: "kotlin" } },
    ],
  },
  {
    label: "Outils & IA",
    tools: [
      { name: "GitHub", icon: { logo: "github" } },
      { name: "VS Code", icon: { generic: "code" } },
      { name: "Claude", icon: { logo: "claude" } },
      { name: "Gemini", icon: { logo: "gemini" } },
    ],
  },
];

// Section « Compétences »
// Les outils sont dans toolGroups ci-dessus.
export const skills = {
  subtitle: "Les outils que j'utilise au quotidien et ce que je peux réaliser pour vous.",
  // Vos 3 domaines de compétences (bloc « Ce que je fais »). Textes validés le 01/12/2026.
  services: [
    {
      icon: "design",
      title: "Design d'Interface & UI/UX",
      text: "Des interfaces claires et ergonomiques, pensées à partir des usages réels : maquettes, prototypes et design system.",
    },
    {
      icon: "security",
      title: "Développement Full‑Stack & Sécurité",
      text: "Des applications web et mobiles complètes, de l'interface à la base de données, sécurisées dès la conception.",
    },
    {
      icon: "devops",
      title: "Qualité, DevOps & Gestion de Projet",
      text: "Un code testé et versionné, des mises en ligne maîtrisées et un suivi de projet rigoureux, du cadrage à la livraison.",
    },
  ],
} as const;

export type SkillServiceIcon = (typeof skills.services)[number]["icon"];

// Section « Projets & Réalisations »
// Pour ajouter un projet : copier un bloc, remplir les champs, et placer l'image dans public/projets/.
// - category    : "Web", "Mobile" ou "Design" (choisit l'icône du visuel de remplacement)
// - image       : chemin depuis public/ (ex. "/projets/mon-projet.jpg"), format paysage 16:10 conseillé.
//                 Sans image, un visuel néon est généré automatiquement.
// - links       : demo = site en ligne, code = dépôt GitHub (laisser vide pour masquer)
// - inProgress  : true = projet en cours de développement (badge « En cours »)
// - upcoming    : true = emplacement « Projet à venir » (à remplacer par un vrai projet)
export type Project = {
  title: string;
  category: "Web" | "Mobile" | "Design";
  description: string;
  tags: string[];
  image?: string;
  links?: { demo?: string; code?: string };
  inProgress?: boolean;
  upcoming?: boolean;
};

export const projects: { title: string; subtitle: string; items: Project[] } = {
  title: "Projets & Réalisations",
  subtitle:
    "Une sélection de mes travaux en design et en développement. Une grande partie de mes réalisations, menées pour des entreprises B2B, reste confidentielle.",
  items: [
    {
      title: "Portfolio KWD97",
      category: "Web",
      description:
        "Conception UI/UX et développement de ce portfolio one-page : style néon, animations au défilement et version mobile dédiée.",
      tags: ["Next.js", "React", "Tailwind CSS", "Motion"],
      links: { code: "https://github.com/Axl-DevOps-972/portfolio" },
    },
    {
      title: "Actance",
      category: "Mobile",
      description:
        "Renforcement de la confiance en soi par l'action. L'utilisateur saisit une intention (« je veux », « j'aimerais ») : Gemini la transforme en plan d'actions concrètes, Claude y ajoute des citations motivantes, et un suivi quotidien l'accompagne jusqu'au « je fais ».",
      tags: ["Kotlin", "Gemini", "Claude"],
      inProgress: true,
    },
    // TODO : remplacer cet emplacement par un vrai projet
    {
      title: "Projet à venir",
      category: "Design",
      description: "Emplacement réservé à une prochaine réalisation design (UI, identité visuelle, print…).",
      tags: [],
      upcoming: true,
    },
  ],
};

// Section « Contact » : formulaire en 3 étapes (projet → coordonnées → message)
export const contact = {
  title: "Contact",
  subtitle: "Intéressé par une collaboration ? Parlons de votre projet.",
  steps: ["Votre projet", "Vos coordonnées", "Votre message"],
  // Choix proposés à l'étape 1 (value : identifiant technique, ne pas modifier une fois en ligne)
  projectTypes: [
    { value: "site-web", label: "Site web", icon: "web" },
    { value: "app-mobile", label: "Application mobile", icon: "mobile" },
    { value: "design", label: "Design UI/UX", icon: "design" },
    { value: "autre", label: "Autre / question", icon: "other" },
  ],
} as const;

export type ProjectTypeIcon = (typeof contact.projectTypes)[number]["icon"];

// Portraits de l'accueil : un portrait différent à chaque visite, à tour de rôle.
// - Fichiers : PNG détourés (fond transparent) dans public/portraits/. JAMAIS les photos d'origine :
//   tout fichier de public/ est téléchargeable par n'importe qui (et visible sur GitHub).
// - width / height : dimensions réelles du fichier en pixels (évite les sauts de mise en page).
// - Liste vide : la silhouette dessinée provisoire s'affiche.
export type Portrait = { src: string; width: number; height: number; alt: string };

export const portraits: Portrait[] = [
  // { src: "/portraits/portrait-1.png", width: 1600, height: 1300, alt: "Axel, de profil, réfléchit devant son ordinateur portable" },
  // { src: "/portraits/portrait-2.png", width: 1600, height: 1300, alt: "Axel, de profil, désigne quelque chose du doigt" },
  // { src: "/portraits/portrait-3.png", width: 1600, height: 1300, alt: "Axel, de profil, la main sous le menton" },
];

// Traitement visuel appliqué aux portraits (en CSS : les fichiers restent des photos détourées normales)
// - "silhouette"   : personnage noir, contour rouge néon
// - "clair-obscur" : photo très assombrie et teintée de rouge, contour lumineux
export const portraitStyle: "silhouette" | "clair-obscur" = "silhouette";

// Pied de page. L'année est écrite en dur (à mettre à jour chaque année) : une date calculée
// à l'affichage serait figée au moment où Next.js pré-génère la page.
export const footer = {
  copyright: `© ${CURRENT_YEAR} KWD97 — Tous droits réservés`,
  credit: "Conçu et développé par Axel",
};

export const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "À propos", href: "#a-propos" },
  { label: "Compétences", href: "#competences" },
  { label: "Projets", href: "#projets" },
  { label: "Contact", href: "#contact" },
] as const;

// Chiffres clés de l'accueil (validés le 04/12/2026)
// - Projets : design et développement confondus, y compris des projets confidentiels non présentés
// - Expérience : calculée depuis START_YEAR (2017)
// - Clients : chiffre réel. Entreprises B2B accompagnées en stage, en Martinique et à l'étranger ;
//   la plupart ont demandé la confidentialité, d'où peu de visuels publiables.
export const stats = [
  { value: 15, suffix: "+", label: "Projets réalisés", icon: "projects" },
  { value: CURRENT_YEAR - START_YEAR, suffix: "+", label: "Années d'expérience", icon: "experience" },
  { value: 10, suffix: "+", label: "Clients satisfaits", icon: "clients" },
  { value: 100, suffix: "%", label: "Passionné", icon: "passion" },
] as const;

export type StatIcon = (typeof stats)[number]["icon"];
