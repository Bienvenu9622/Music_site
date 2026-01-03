export interface Project {
  id: string;
  title: string;
  sector: string;
  location: string;
  description: string;
  fullDescription?: string;
  impact: {
    metric: string;
    value: string;
  }[];
  image?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "jabuka-logistics",
    title: "Jabuka Logistics",
    sector: "Logistique & Transport",
    location: "Bujumbura, Burundi",
    description: "Plateforme de logistique innovante facilitant le transport et la distribution pour les PME burundaises.",
    fullDescription: "Jabuka Logistics révolutionne le secteur de la logistique au Burundi en connectant les PME avec des solutions de transport efficaces et abordables. La plateforme permet aux entrepreneurs de gérer leurs chaînes d'approvisionnement de manière plus fluide, réduisant les coûts et améliorant la fiabilité des livraisons.",
    impact: [
      { metric: "PME connectées", value: "150+" },
      { metric: "Réduction des coûts", value: "30%" },
      { metric: "Emplois créés", value: "45" },
    ],
    featured: true,
  },
  {
    id: "agri-tech-burundi",
    title: "AgriTech Solutions",
    sector: "Agriculture & Technologie",
    location: "Gitega, Burundi",
    description: "Solutions technologiques pour moderniser l'agriculture et améliorer la productivité des petits exploitants.",
    fullDescription: "AgriTech Solutions développe des outils numériques et des services d'accompagnement pour les agriculteurs burundais. L'entreprise propose des applications mobiles pour la gestion des cultures, l'accès aux informations météorologiques et la connexion avec les marchés.",
    impact: [
      { metric: "Agriculteurs accompagnés", value: "500+" },
      { metric: "Augmentation de rendement", value: "25%" },
      { metric: "Revenus générés", value: "$200K+" },
    ],
    featured: true,
  },
  {
    id: "green-energy-burundi",
    title: "Green Energy Burundi",
    sector: "Énergie Renouvelable",
    location: "Bujumbura, Burundi",
    description: "Installation de solutions solaires pour les entreprises et ménages, favorisant l'accès à une énergie propre et abordable.",
    fullDescription: "Green Energy Burundi se spécialise dans l'installation de systèmes solaires pour les PME et les ménages. L'entreprise contribue à réduire la dépendance aux sources d'énergie traditionnelles tout en créant des opportunités d'emploi dans le secteur des énergies renouvelables.",
    impact: [
      { metric: "Systèmes installés", value: "200+" },
      { metric: "Foyers alimentés", value: "800+" },
      { metric: "Émissions évitées", value: "50T CO2" },
    ],
    featured: true,
  },
  {
    id: "fintech-burundi",
    title: "FinTech Mobile",
    sector: "Services Financiers",
    location: "Bujumbura, Burundi",
    description: "Plateforme de paiement mobile facilitant l'inclusion financière et les transactions pour les PME.",
    fullDescription: "FinTech Mobile développe des solutions de paiement mobile accessibles aux PME et aux entrepreneurs du secteur informel. La plateforme permet des transactions sécurisées et facilite l'accès aux services financiers pour les populations sous-bancarisées.",
    impact: [
      { metric: "Utilisateurs actifs", value: "5,000+" },
      { metric: "Transactions mensuelles", value: "$500K+" },
      { metric: "PME intégrées", value: "300+" },
    ],
    featured: false,
  },
  {
    id: "education-tech",
    title: "EduTech Burundi",
    sector: "Éducation & Formation",
    location: "Bujumbura, Burundi",
    description: "Plateforme d'apprentissage en ligne offrant des formations professionnelles aux entrepreneurs et aux jeunes.",
    fullDescription: "EduTech Burundi propose des cours en ligne et des programmes de formation professionnelle adaptés au contexte local. La plateforme vise à renforcer les compétences entrepreneuriales et techniques nécessaires pour développer des entreprises durables.",
    impact: [
      { metric: "Apprenants inscrits", value: "2,000+" },
      { metric: "Cours disponibles", value: "50+" },
      { metric: "Taux de complétion", value: "75%" },
    ],
    featured: false,
  },
  {
    id: "healthcare-tech",
    title: "HealthTech Solutions",
    sector: "Santé & Bien-être",
    location: "Bujumbura, Burundi",
    description: "Solutions technologiques pour améliorer l'accès aux soins de santé et aux services médicaux.",
    fullDescription: "HealthTech Solutions développe des applications et des plateformes pour faciliter l'accès aux soins de santé, la prise de rendez-vous médicaux et la gestion des dossiers patients pour les cliniques et centres de santé.",
    impact: [
      { metric: "Patients servis", value: "10,000+" },
      { metric: "Cliniques partenaires", value: "25+" },
      { metric: "Rendez-vous gérés", value: "50K+" },
    ],
    featured: false,
  },
];

export const getFeaturedProjects = (): Project[] => {
  return projects.filter((p) => p.featured);
};

export const getProjectById = (id: string): Project | undefined => {
  return projects.find((p) => p.id === id);
};

export const getProjectsBySector = (sector: string): Project[] => {
  return projects.filter((p) => p.sector === sector);
};

export const getAllSectors = (): string[] => {
  return Array.from(new Set(projects.map((p) => p.sector)));
};

