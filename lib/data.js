export const site = {
  name: "Ahlem Bouguerra",
  initials: "AB",
  // Place the photo file at public/profile.jpg — falls back to initials if missing.
  photoUrl: "/profile.jpg",
  role: "Développeuse Full Stack",
  tagline:
    "Je développe des applications web chez MindCraft2B depuis août 2025. La plupart tournent aujourd'hui en production : un ERP pour garages, un système de pointage, une plateforme e-commerce, un agent IA de service client. J'aime suivre un projet de bout en bout, de la base de données jusqu'à la mise en ligne.",
  // Texte court utilisé pour Google et l'aperçu des liens (LinkedIn, WhatsApp…).
  metaDescription:
    "Ahlem Bouguerra, développeuse Full Stack à Sousse (React, Next.js, Node.js, PostgreSQL). Des applications web en production : ERP, e-commerce, agents IA.",
  location: "Sousse, Sidi Bou Ali — Tunisie",
  email: "ahlembouguerra12@gmail.com",
  phoneDisplay: "+216 50 441 465",
  phoneHref: "tel:+21650441465",
  availability: "Ouverte à de nouvelles opportunités",
  // CV servi depuis public/ — remplacer le fichier à chaque nouvelle version du CV.
  cvUrl: "/cv-ahlem-bouguerra.pdf",
  // Laisser vide tant que l'URL n'existe pas : le bouton correspondant reste masqué.
  linkedinUrl: "https://www.linkedin.com/in/ahlem-bouguerra-a90493331",
  githubUrl: "",
};

export const skills = [
  {
    category: "Langages",
    icon: "Braces",
    items: ["JavaScript", "Python", "Dart"],
  },
  {
    category: "Front-end",
    icon: "Layers",
    items: ["React", "Next.js", "HTML", "CSS"],
  },
  {
    category: "Back-end",
    icon: "Server",
    items: ["Node.js", "Express.js", "Django", "FastAPI"],
  },
  {
    category: "Bases de données",
    icon: "Database",
    items: ["PostgreSQL", "MySQL", "MongoDB", "pgvector"],
  },
  {
    category: "Outils et technologies",
    icon: "Settings",
    items: [
      "Prisma",
      "Redis",
      "BullMQ",
      "Docker",
      "Linux",
      "Git",
      "CI/CD",
      "WebSockets",
      "n8n",
      "MinIO",
    ],
  },
  {
    category: "IA et intégrations",
    icon: "Bot",
    items: [
      "API OpenAI",
      "Pipeline RAG",
      "Facebook Graph API",
      "Meta Marketing API",
      "Conversions API",
      "Telegram Bot API",
      "Playwright",
    ],
  },
];

export const experiences = [
  {
    title: "Développeuse Full Stack",
    company: "MindCraft2B",
    period: "Août 2025 – Aujourd'hui",
    location: "Sousse",
    current: true,
    description:
      "Je travaille sur des applications web de gestion, du choix de l'architecture jusqu'à la mise en production. Au quotidien :",
    highlights: [
      "Interfaces et fonctionnalités web en React et Next.js",
      "API et services back-end en Node.js et Express.js",
      "Modélisation des données avec Prisma et PostgreSQL",
      "Déploiement et suivi des applications sur VPS Linux, avec pipeline CI/CD",
    ],
    tech: ["React", "Next.js", "Node.js", "Express.js", "Prisma", "PostgreSQL", "Docker", "Linux"],
    icon: "🚀",
  },
  {
    title: "Stage de fin d'études",
    company: "Vizmerald",
    period: "Janvier – Mai 2025",
    location: "Sousse Technopole",
    description:
      "Mon projet de fin d'études : une solution connectée à Odoo, en deux modules. Côté RH, la gestion des employés, des compétences, des formations et l'affectation des tâches. Côté Qualité, la documentation et la validation des défauts, des tableaux de bord avec indicateurs KPI et un suivi par QR code.",
    tech: ["Django", "Next.js", "PostgreSQL", "MongoDB", "Odoo"],
    icon: "💼",
  },
  {
    title: "Stage de perfectionnement",
    company: "CyberShield",
    period: "Janvier – Février 2024",
    location: "Sousse",
    description:
      "Une application e-commerce complète : commandes en ligne, catalogue de produits géré dynamiquement et base de données MySQL. Front-end en React, back-end en PHP.",
    tech: ["React", "PHP", "MySQL"],
    icon: "🛒",
  },
  {
    title: "Stage d'initiation",
    company: "CyberShield",
    period: "Janvier – Février 2023",
    location: "Sousse",
    description: "Mon premier site web, en HTML et CSS, et mes premiers pas en JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"],
    icon: "🌐",
  },
];

export const projectFilters = ["Tous", "Professionnel", "Stages & académique"];

// status: "production" affiche le badge « En production » sur la carte.
//
// media : captures d'écran et vidéos de démo, affichées dans une galerie au clic.
// Déposer les fichiers dans public/projects/<dossier>/ puis les lister ici, dans
// l'ordre voulu (le premier sert de vignette sur la carte). Exemple :
//   media: [
//     { type: "image", src: "/projects/erp-garage/tableau-de-bord.webp", caption: "Tableau de bord du garage" },
//     { type: "video", src: "/projects/erp-garage/demo.mp4", poster: "/projects/erp-garage/demo.webp", caption: "Créer un ordre de travail" },
//   ],
// Laisser media vide (ou l'enlever) : la carte reste sans vignette.
// Les projets avec captures s'affichent automatiquement en premier.
export const projects = [
  {
    name: "Agent IA omnicanal de service client",
    company: "MindCraft2B",
    status: "production",
    description:
      "Un agent conversationnel qui répond aux clients sur Facebook et Instagram. Il reçoit les messages par webhooks, va chercher les bonnes informations dans le catalogue produits grâce à un pipeline RAG, et assiste les agents humains depuis un tableau de bord en temps réel. Les traitements lourds passent par des files de tâches.",
    tech: ["Node.js", "Express", "PostgreSQL", "pgvector", "Redis", "BullMQ", "OpenAI API", "Next.js", "WebSockets"],
    media: [], // public/projects/agent-ia/
    category: "Professionnel",
  },
  {
    name: "ERP pour garages mécaniques",
    company: "MindCraft2B",
    status: "production",
    description:
      "Tout ce qu'il faut pour faire tourner un atelier : réservations des clients, parc de véhicules, ordres de travail, interventions, stocks, achats, ventes, facturation et reporting. Chaque profil (administrateur, garage, client) a ses propres accès, et les tâches répétitives sont automatisées.",
    tech: ["Node.js", "Express.js", "Next.js", "Prisma", "PostgreSQL"],
    media: [
      { type: "image", src: "/projects/erp-garage/01-tableau-de-bord.webp", caption: "Tableau de bord de l'atelier du jour" },
      { type: "image", src: "/projects/erp-garage/02-ordres-de-travail.webp", caption: "Suivi des ordres de travail" },
      { type: "image", src: "/projects/erp-garage/03-planning-atelier.webp", caption: "Planning journalier par mécanicien" },
      { type: "image", src: "/projects/erp-garage/04-factures.webp", caption: "Factures et suivi des paiements" },
    ],
    category: "Professionnel",
  },
  {
    name: "Système de pointage et de calcul des honoraires",
    company: "MindCraft2B",
    status: "production",
    description:
      "Pointage des entrées, pauses et sorties, calcul des heures et des salaires, gestion des employés, des congés et des avances. Les rapports s'exportent en PDF et Excel, avec des accès selon les rôles. Côté mise en ligne, les déploiements se font avec bascule de version et retour arrière (rollback) en cas d'échec.",
    tech: ["Express.js", "Next.js", "Prisma", "PostgreSQL"],
    media: [
      { type: "image", src: "/projects/pointage/01-pointage-du-jour.webp", caption: "Pointages de l'équipe du jour" },
      { type: "image", src: "/projects/pointage/02-salaires.webp", caption: "Bulletins de paie du mois" },
      { type: "image", src: "/projects/pointage/03-avances.webp", caption: "Validation des avances sur salaire" },
      { type: "image", src: "/projects/pointage/04-taches.webp", caption: "Suivi des tâches en Kanban" },
    ],
    category: "Professionnel",
  },
  {
    name: "E-commerce tunisien multi-boutiques",
    company: "MindCraft2B",
    status: "production",
    description:
      "Une plateforme pour gérer plusieurs boutiques en ligne depuis une seule interface, chacune avec ses propres comptes de livraison. Ouvrir une nouvelle boutique se fait automatiquement. J'ai travaillé sur :",
    highlights: [
      "Un éditeur de thème avec aperçu en direct : couleurs, textes et bouton d'achat changent à l'écran avant même d'enregistrer",
      "Un éditeur de code dans l'admin, pour modifier la vitrine et publier les changements sur le site",
      "La confirmation des commandes sur WhatsApp : le client répond ✅, ❌ ou ✏️ et la commande se met à jour toute seule",
      "Des pages produit pensées pour le mobile, chargées en 2,8 s au lieu de 5 s même en 3G, avec une mesure PageSpeed chaque semaine",
      "Le suivi des ventes et du bénéfice net, pertes sur les colis retournés comprises, et des paiements des transporteurs",
      "Le contrôle du Pixel et de l'API Conversions de Meta : les vraies commandes comparées à ce qui part réellement chez Facebook",
      "La performance de l'équipe : heures de travail tirées de l'appli de pointage, taux de confirmation et de livraison",
      "Les commandes, les stocks (ruptures confirmées et à venir), les paniers abandonnés et les colis perdus",
      "Une API pour connecter une application de livraison, et le déploiement sur serveur Linux",
    ],
    tech: ["TypeScript", "React", "TanStack Router", "Node.js", "Express.js", "Prisma", "PostgreSQL", "Facebook Pixel", "Conversions API"],
    media: [
      { type: "image", src: "/projects/e-commerce/01-theme.webp", caption: "Aperçu en direct du thème de la boutique" },
      { type: "image", src: "/projects/e-commerce/02-mobile.webp", caption: "Fiche produit et commande sur mobile" },
      { type: "image", src: "/projects/e-commerce/03-bot-whatsapp.webp", caption: "Confirmation des commandes par WhatsApp" },
      { type: "image", src: "/projects/e-commerce/04-tableau-de-bord.webp", caption: "Tableau de bord des ventes" },
      { type: "image", src: "/projects/e-commerce/05-pixel-capi.webp", caption: "Contrôle du Pixel et de l'API Conversions" },
      { type: "image", src: "/projects/e-commerce/06-performance-equipe.webp", caption: "Performance de l'équipe par employé" },
      { type: "image", src: "/projects/e-commerce/07-pagespeed.webp", caption: "Scores PageSpeed des pages produit" },
      { type: "image", src: "/projects/e-commerce/08-editeur-code.webp", caption: "Éditeur de code de la vitrine" },
    ],
    category: "Professionnel",
  },
  {
    name: "Meta Ads Agent",
    company: "MindCraft2B",
    status: "production",
    description:
      "Un agent qui surveille les performances des campagnes Meta Ads et envoie une alerte Telegram dès qu'une règle est déclenchée. Les règles sont configurables, plusieurs comptes peuvent être suivis, et les dépenses sont suivies au fil de l'eau. Il génère aussi des créations vidéo et carrousel via l'API Marketing, avec les médias stockés sur MinIO.",
    tech: ["Python", "FastAPI", "React", "Telegram Bot API", "Meta Marketing API", "MinIO"],
    media: [], // public/projects/meta-ads-agent/
    category: "Professionnel",
  },
  {
    name: "Suivi et gestion des colis",
    company: "MindCraft2B",
    description:
      "Le suivi des colis chez plusieurs transporteurs : création et mise à jour des statuts, import en masse, gestion des retours, et une alerte quand un colis est bloqué ou perdu. Les statuts se mettent à jour par scan, avec l'intégration de Colis Express.",
    tech: ["Node.js", "Express.js", "Prisma", "PostgreSQL", "Next.js"],
    media: [], // public/projects/suivi-colis/
    category: "Professionnel",
  },
  {
    name: "Ad Data Extractor",
    company: "MindCraft2B",
    status: "production",
    description:
      "Un outil qui récupère automatiquement les publicités de la Facebook Ad Library avec Playwright, les enregistre et leur attribue une note. Un tableau de bord permet de planifier les extractions.",
    tech: ["Node.js", "Express.js", "Playwright", "PostgreSQL", "Prisma", "Next.js"],
    media: [], // public/projects/ad-data-extractor/
    category: "Professionnel",
  },
  {
    name: "FB Scheduler",
    company: "MindCraft2B",
    status: "production",
    description:
      "Planification et publication automatique de posts Facebook (photos et vidéos) via l'API Graph. Les publications sont déclenchées par des tâches CRON et des webhooks, et un post qui échoue est relancé automatiquement.",
    tech: ["Node.js", "Express.js", "PostgreSQL", "React", "n8n", "Facebook Graph API"],
    media: [], // public/projects/fb-scheduler/
    category: "Professionnel",
  },
  {
    name: "Solution RH & Qualité",
    company: "Vizmerald",
    period: "2025",
    description:
      "Mon projet de fin d'études, connecté à Odoo : un module RH (employés, compétences, formations, affectation des tâches) et un module Qualité (défauts, validation, indicateurs KPI, QR code).",
    tech: ["Django", "Next.js", "PostgreSQL", "MongoDB", "Odoo"],
    category: "Stages & académique",
  },
  {
    name: "Application e-commerce",
    company: "CyberShield",
    period: "2024",
    description:
      "Commandes en ligne, gestion dynamique des produits et base MySQL. Front-end en React, back-end en PHP.",
    tech: ["React", "PHP", "MySQL"],
    category: "Stages & académique",
  },
  {
    name: "Gestion de bibliothèque",
    company: "Hackathon Java",
    period: "ISET Kairouan",
    description:
      "Une application de gestion de bibliothèque pour la faculté, codée en temps limité pendant un hackathon.",
    tech: ["Java"],
    category: "Stages & académique",
  },
];

// Petite mention sous la galerie : les captures ne montrent pas de vraies données clients.
export const projectMediaNote = "Données fictives ou masquées";

// Chiffres affichés sous la présentation. Le nombre d'applications en production
// se met à jour tout seul à partir de la liste des projets.
export const heroStats = [
  {
    value: String(projects.filter((p) => p.status === "production").length),
    label: "applications en production",
  },
  { value: "1 an+", label: "d'expérience en entreprise" },
  { value: "Bac+3", label: "Licence, mention Bien" },
];

export const education = [
  {
    degree: "Licence en Technologie de l'Informatique",
    specialization: "Développement des Systèmes d'Information",
    school: "ISET Kairouan",
    period: "2022 – 2025",
    mention: "Mention Bien",
  },
  {
    degree: "Baccalauréat — Sciences expérimentales",
    school: "Lycée Sidi Bou Ali, Sousse",
    period: "2022",
    mention: "Mention Assez Bien",
  },
];

export const formations = [
  { text: "Développement web MERN Stack — Orange Digital Center, Club ISET Kairouan", icon: "🌟" },
  { text: "Développement mobile Flutter — Orange Digital Center, Club ISET Kairouan", icon: "📱" },
];

export const languages = [
  { name: "Arabe", level: "Langue maternelle", value: 100 },
  { name: "Français", level: "Courant", value: 85 },
  { name: "Anglais", level: "Intermédiaire", value: 60 },
];
