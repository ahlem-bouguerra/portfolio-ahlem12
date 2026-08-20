export const site = {
  name: "Ahlem Bouguerra",
  initials: "AB",
  // Place the photo file at public/profile.jpg — falls back to initials if missing.
  photoUrl: "/profile.jpg",
  role: "Développeuse Full Stack Junior",
  tagline:
    "Jeune diplômée en Développement des Systèmes d'Information, passionnée par le web et les données. Je transforme des besoins concrets en applications robustes, de la base de données à l'interface.",
  location: "Sousse, Sidi Bou Ali, Tunisie",
  email: "ahlembouguerra@outlook.fr",
  phoneDisplay: "+216 21 939 809",
  phoneHref: "tel:+21621939809",
  availability: "Disponible pour une opportunité Full Stack",
  // Laisser vide tant que les URLs réelles ne sont pas fournies :
  // les boutons correspondants restent masqués automatiquement.
  linkedinUrl: "",
  githubUrl: "",
};

export const skills = [
  {
    category: "Langages",
    icon: "Braces",
    items: ["Python", "Java", "C++", "Dart", "PHP", "JavaScript", "TypeScript"],
  },
  {
    category: "Back-end",
    icon: "Server",
    items: [
      "Django",
      "Laravel",
      "Spring Boot",
      "Node.js / Express",
      "NestJS",
      "FastAPI",
      "REST API",
      "MVC",
      "Microservices",
      "JWT",
      "WebSocket",
    ],
  },
  {
    category: "Front-end",
    icon: "Layers",
    items: [
      "React.js",
      "Next.js",
      "TanStack Router / Query / Start",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
    ],
  },
  {
    category: "Mobile",
    icon: "Smartphone",
    items: ["Flutter (Dart)", "Android Studio (Java)"],
  },
  {
    category: "Bases de données",
    icon: "Database",
    items: ["PostgreSQL", "MySQL", "MongoDB", "pgvector", "Prisma", "Redis"],
  },
  {
    category: "APIs & Intégrations",
    icon: "Globe",
    items: [
      "Facebook Graph API",
      "Meta Marketing API",
      "Conversions API",
      "OpenAI API",
      "Telegram Bot API",
      "BullMQ",
    ],
  },
  {
    category: "Outils & DevOps",
    icon: "Settings",
    items: [
      "Docker",
      "Docker Compose",
      "Git / GitHub",
      "Playwright",
      "n8n",
      "Puppeteer",
      "ExcelJS",
      "Cloudinary",
      "MinIO",
      "UML",
      "Scrum",
    ],
  },
];

export const experiences = [
  {
    title: "Stage professionnel",
    company: "MindCraft2B",
    period: "Août 2025 – Présent",
    location: "Sousse",
    current: true,
    description:
      "Conception et développement d'un ERP pour garages mécaniques (réservations, parc véhicules, ordres de travail, stocks, facturation, reporting) avec architecture sécurisée multi-rôles Admin / Garage / Client. En parallèle, développement de sept projets satellites : agent IA omnicanal, automatisation Meta Ads, plateforme e-commerce, scraping publicitaire, planification de contenus et suivi logistique.",
    tech: ["Express.js", "Next.js", "NestJS", "Flutter", "PostgreSQL", "Redis"],
    icon: "🚀",
  },
  {
    title: "Stage de fin d'études",
    company: "Vizmerald",
    period: "Janvier – Mai 2025",
    location: "Sousse Technopole",
    description:
      "Développement d'une solution digitale connectée à Odoo : module RH (gestion des employés, compétences, affectation intelligente des tâches) et module Qualité (documentation des défauts, traçabilité, KPIs temps réel, QR code).",
    tech: ["Django", "Next.js", "PostgreSQL", "MongoDB", "Odoo"],
    icon: "💼",
  },
  {
    title: "Stage de perfectionnement",
    company: "CyberShield",
    period: "Janvier – Février 2024",
    location: "Khzema, Sousse",
    description:
      "Développement d'une application web e-commerce avec gestion dynamique des produits, système de commande en ligne et connexion à une base de données MySQL.",
    tech: ["React", "PHP", "MySQL"],
    icon: "🛒",
  },
  {
    title: "Stage d'initiation",
    company: "CyberShield",
    period: "Janvier – Février 2023",
    location: "Khzema, Sousse",
    description:
      "Développement d'un site web en HTML/CSS et première initiation à JavaScript dans le cadre d'une formation pratique.",
    tech: ["HTML", "CSS", "JavaScript"],
    icon: "🌐",
  },
];

export const projectFilters = ["Tous", "MindCraft2B", "Vizmerald", "CyberShield", "Hackathon"];

export const projects = [
  {
    name: "ERP Garage Mécanique",
    company: "MindCraft2B",
    period: "2025 — en cours",
    description:
      "Plateforme complète de gestion pour garages mécaniques : réservations clients, parc véhicules, ordres de travail, stocks et facturation. Architecture sécurisée multi-rôles avec traçabilité complète des opérations.",
    tech: ["Express.js", "Next.js", "Flutter", "JWT"],
    category: "MindCraft2B",
    featured: true,
  },
  {
    name: "Agent IA Omnicanal",
    company: "MindCraft2B",
    period: "2025",
    description:
      "Agent de service client basé sur l'IA pour Facebook & Instagram : architecture microservices NestJS, pipeline RAG avec recherche vectorielle et dashboard temps réel pour le suivi des conversations et du catalogue produits.",
    tech: ["NestJS", "OpenAI API", "PostgreSQL", "pgvector", "Redis", "BullMQ"],
    category: "MindCraft2B",
    featured: true,
  },
  {
    name: "E-Commerce Tunisien",
    company: "MindCraft2B",
    period: "2025",
    description:
      "Plateforme e-commerce complète (backoffice + storefront) avec gestion des stocks, codes promo, thème dynamique et intégration Facebook Pixel / Conversions API. Expose une API REST sécurisée par JWT pour une application tierce de livraison.",
    tech: ["React", "TanStack Router", "Express", "Prisma", "PostgreSQL"],
    category: "MindCraft2B",
    featured: true,
  },
  {
    name: "Meta Ads Agent",
    company: "MindCraft2B",
    period: "2025",
    description:
      "Agent d'optimisation automatique de campagnes Meta Ads : surveillance des performances en temps réel, alertes Telegram, moteur de règles configurable et création automatisée de créatifs vidéo/carrousel via l'API Marketing.",
    tech: ["Python", "FastAPI", "React", "Vite", "Meta Marketing API"],
    category: "MindCraft2B",
    featured: true,
  },
  {
    name: "Système de Pointage & Honoraires",
    company: "MindCraft2B",
    period: "2025",
    description:
      "Application de gestion du temps de travail et de la paie : pointage horodaté, calcul automatique des heures et salaires, gestion des congés et rapports exportables en PDF/Excel.",
    tech: ["Express", "Prisma", "PostgreSQL", "TanStack Start", "shadcn/ui"],
    category: "MindCraft2B",
  },
  {
    name: "FB Scheduler",
    company: "MindCraft2B",
    period: "2025",
    description:
      "Outil de planification et de publication automatique de contenus sur Facebook, avec workflows déclenchés par CRON/webhook et gestion des échecs et reprises.",
    tech: ["Node.js", "Express", "PostgreSQL", "React", "n8n"],
    category: "MindCraft2B",
  },
  {
    name: "Ad Data Extractor",
    company: "MindCraft2B",
    period: "2025",
    description:
      "Outil de scraping automatisé des publicités de la Facebook Ad Library, avec dashboard de planification des extractions et notation automatique des annonces.",
    tech: ["Node.js", "Playwright", "Prisma", "Next.js"],
    category: "MindCraft2B",
  },
  {
    name: "Suivi & Gestion des Colis",
    company: "MindCraft2B",
    period: "2025",
    description:
      "Application de suivi de colis multi-transporteurs : mise à jour des statuts par scan, import en masse, gestion des retours et alertes sur colis bloqués ou perdus.",
    tech: ["Node.js", "Express", "Prisma", "Next.js"],
    category: "MindCraft2B",
  },
  {
    name: "Solution RH & Qualité",
    company: "Vizmerald",
    period: "2025",
    description:
      "Solution digitale connectée à Odoo avec un module RH (compétences, affectation intelligente des tâches) et un module Qualité (traçabilité, KPIs temps réel, QR code).",
    tech: ["Django", "Next.js", "PostgreSQL", "MongoDB", "Odoo"],
    category: "Vizmerald",
    featured: true,
  },
  {
    name: "Plateforme E-commerce",
    company: "CyberShield",
    period: "2024",
    description:
      "Application e-commerce avec gestion dynamique des produits et système de commande en ligne connecté à une base MySQL.",
    tech: ["React", "PHP", "MySQL"],
    category: "CyberShield",
  },
  {
    name: "Gestion de Bibliothèque",
    company: "Hackathon Java",
    period: "Faculté",
    description:
      "Application de gestion de bibliothèque développée en temps limité lors d'un hackathon universitaire en Java.",
    tech: ["Java"],
    category: "Hackathon",
  },
];

export const education = [
  {
    degree: "Licence en Technologie Informatique",
    specialization: "Développement des Systèmes d'Information",
    school: "ISET Kairouan",
    period: "2022 – 2025",
    mention: "Mention Bien",
  },
  {
    degree: "Baccalauréat en Sciences Expérimentales",
    school: "Lycée Sidi Bou Ali, Sousse",
    period: "2022",
    mention: "Mention Assez Bien",
  },
];

export const formations = [
  { text: "Hackathon Java — Application de gestion de bibliothèque", icon: "⚡" },
  { text: "Formation Développement Web MERN Stack — Orange Digital Center, ISET Kairouan", icon: "🌟" },
  { text: "Formation Développement Mobile Flutter — Orange Digital Center, ISET Kairouan", icon: "📱" },
];

export const languages = [
  { name: "Arabe", level: "Langue maternelle", value: 100 },
  { name: "Français", level: "Courant", value: 90 },
  { name: "Anglais", level: "Professionnel", value: 75 },
];
