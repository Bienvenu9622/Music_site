export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image?: string;
  linkedin?: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "jean-baptiste",
    name: "Jean-Baptiste Nkurunziza",
    role: "Fondateur & Directeur Général",
    bio: "Entrepreneur et investisseur avec plus de 15 ans d'expérience dans le développement des PME en Afrique de l'Est. Passionné par la transformation du secteur informel et l'impact social.",
    linkedin: "https://bi.linkedin.com/in/jean-baptiste-nkurunziza",
  },
  {
    id: "marie-claire",
    name: "Marie-Claire Ndayishimiye",
    role: "Directrice des Investissements",
    bio: "Experte en finance et investissement d'impact, spécialisée dans l'accompagnement des PME africaines. Ancienne consultante pour des institutions de développement international.",
    linkedin: "https://bi.linkedin.com/in/marie-claire-ndayishimiye",
  },
  {
    id: "pierre",
    name: "Pierre Hakizimana",
    role: "Directeur des Opérations",
    bio: "Ingénieur de formation avec une expertise en gestion opérationnelle et transformation digitale. Accompagne les entreprises dans leur structuration et leur croissance.",
    linkedin: "https://bi.linkedin.com/in/pierre-hakizimana",
  },
  {
    id: "sophie",
    name: "Sophie Mukamana",
    role: "Responsable Partenariats",
    bio: "Spécialiste en développement de partenariats stratégiques et en relations avec les investisseurs. Connecte Jabuka avec l'écosystème régional et international.",
    linkedin: "https://bi.linkedin.com/in/sophie-mukamana",
  },
];

