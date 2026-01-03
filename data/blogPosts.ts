export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image?: string;
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: "jabuka-investments-week-2024",
    title: "Jabuka Investments Week 2024 : Rassembler l'écosystème entrepreneurial",
    excerpt: "Retour sur la première édition de Jabuka Investments Week, un événement phare qui a rassemblé entrepreneurs, investisseurs et partenaires autour de l'innovation et du développement au Burundi.",
    content: `
      <p>La première édition de Jabuka Investments Week s'est tenue du 15 au 19 octobre 2024 à Bujumbura, marquant un moment historique pour l'écosystème entrepreneurial burundais. Cet événement a réuni plus de 300 participants, incluant des entrepreneurs, des investisseurs, des partenaires de développement et des représentants gouvernementaux.</p>
      
      <h2>Un événement pour connecter et inspirer</h2>
      <p>Jabuka Investments Week a été conçu comme une plateforme de rencontre et d'échange pour tous les acteurs de l'écosystème entrepreneurial. L'objectif principal était de créer des opportunités de networking, de partager des connaissances et de mettre en lumière les innovations locales.</p>
      
      <h2>Programme riche et varié</h2>
      <p>L'événement a proposé un programme diversifié incluant :</p>
      <ul>
        <li>Des conférences sur les tendances de l'investissement en Afrique de l'Est</li>
        <li>Des ateliers pratiques sur le financement et la croissance des PME</li>
        <li>Des pitch sessions pour les entrepreneurs en recherche de financement</li>
        <li>Des tables rondes sur les défis du secteur informel</li>
        <li>Des visites de sites pour découvrir les projets soutenus par Jabuka</li>
      </ul>
      
      <h2>Impact et résultats</h2>
      <p>Cette première édition a permis de :</p>
      <ul>
        <li>Connecter plus de 50 entrepreneurs avec des investisseurs potentiels</li>
        <li>Lancer 3 nouveaux partenariats stratégiques</li>
        <li>Identifier 15 projets prometteurs pour un accompagnement futur</li>
        <li>Créer une dynamique positive autour de l'entrepreneuriat au Burundi</li>
      </ul>
      
      <p>Jabuka Investments Week s'impose déjà comme un rendez-vous incontournable pour l'écosystème entrepreneurial burundais et de la région.</p>
    `,
    author: "Équipe Jabuka Investments",
    date: "2024-10-25",
    category: "Événements",
    featured: true,
  },
  {
    id: "missing-middle-opportunity",
    title: "Le 'Missing Middle' : Une opportunité d'investissement inexploitée",
    excerpt: "Pourquoi investir dans le 'missing middle' représente une opportunité unique de générer à la fois un impact social significatif et des retours financiers durables en Afrique de l'Est.",
    content: `
      <p>Le terme "missing middle" désigne cette catégorie d'entreprises qui se situent entre les micro-entreprises et les grandes corporations. Au Burundi et dans la région, ces PME représentent un potentiel énorme mais restent largement sous-financées.</p>
      
      <h2>Le défi du financement</h2>
      <p>Les PME du "missing middle" font face à un défi majeur : elles sont trop grandes pour les microcrédits traditionnels, mais trop petites ou trop informelles pour accéder aux financements bancaires classiques. Cette situation crée un véritable "fossé de financement" qui limite leur croissance.</p>
      
      <h2>Notre approche</h2>
      <p>Chez Jabuka Investments, nous avons développé une méthodologie spécifique pour accompagner ces entreprises :</p>
      <ul>
        <li><strong>IDENTIFY</strong> : Identifier les entreprises prometteuses avec un potentiel de croissance</li>
        <li><strong>UNBLOCK</strong> : Débloquer les obstacles structurels et réglementaires</li>
        <li><strong>EQUIP</strong> : Équiper les entrepreneurs avec les outils et compétences nécessaires</li>
        <li><strong>MULTIPLY</strong> : Multiplier l'impact à travers un accompagnement stratégique</li>
        <li><strong>CONNECT</strong> : Connecter avec l'écosystème et les opportunités</li>
      </ul>
      
      <h2>Impact mesurable</h2>
      <p>Notre approche a permis de transformer des dizaines d'entreprises informelles en structures formelles viables, créant des emplois durables et contribuant au développement économique local.</p>
    `,
    author: "Jean-Baptiste Nkurunziza",
    date: "2024-09-15",
    category: "Investissement",
    featured: true,
  },
  {
    id: "success-story-jabuka-logistics",
    title: "Success Story : Comment Jabuka Logistics transforme le secteur du transport",
    excerpt: "Découvrez comment notre investissement dans Jabuka Logistics a permis de créer une plateforme innovante qui connecte les PME avec des solutions de transport efficaces.",
    content: `
      <p>Jabuka Logistics est l'une de nos success stories les plus emblématiques. En 2023, nous avons identifié cette startup prometteuse qui cherchait à révolutionner le secteur de la logistique au Burundi.</p>
      
      <h2>Le défi initial</h2>
      <p>Les PME burundaises faisaient face à des défis majeurs dans la gestion de leurs chaînes d'approvisionnement : coûts élevés, manque de fiabilité, et difficultés à trouver des transporteurs de confiance.</p>
      
      <h2>Notre intervention</h2>
      <p>Nous avons accompagné Jabuka Logistics à travers :</p>
      <ul>
        <li>Un financement initial pour développer la plateforme technologique</li>
        <li>Un accompagnement stratégique pour structurer l'entreprise</li>
        <li>Des connexions avec des partenaires logistiques locaux</li>
        <li>Un support pour la formalisation et la conformité réglementaire</li>
      </ul>
      
      <h2>Résultats</h2>
      <p>Aujourd'hui, Jabuka Logistics :</p>
      <ul>
        <li>Connecte plus de 150 PME avec des solutions de transport</li>
        <li>A réduit les coûts logistiques de 30% en moyenne</li>
        <li>A créé 45 emplois directs et indirects</li>
        <li>Continue de croître et d'étendre ses services</li>
      </ul>
      
      <p>Cette success story illustre parfaitement notre mission : transformer des entreprises prometteuses en acteurs clés de l'économie formelle.</p>
    `,
    author: "Équipe Jabuka Investments",
    date: "2024-08-20",
    category: "Success Stories",
    featured: false,
  },
  {
    id: "entrepreneurship-burundi",
    title: "L'entrepreneuriat au Burundi : Défis et opportunités",
    excerpt: "Une analyse approfondie de l'écosystème entrepreneurial burundais et des opportunités qui s'offrent aux entrepreneurs locaux.",
    content: `
      <p>Le Burundi présente un écosystème entrepreneurial en pleine émergence, avec des défis uniques mais aussi des opportunités considérables.</p>
      
      <h2>Les défis</h2>
      <p>Les entrepreneurs burundais font face à plusieurs défis structurels :</p>
      <ul>
        <li>Accès limité au financement</li>
        <li>Infrastructure technologique en développement</li>
        <li>Formalisation des entreprises informelles</li>
        <li>Accès aux marchés régionaux</li>
      </ul>
      
      <h2>Les opportunités</h2>
      <p>Malgré ces défis, le Burundi offre des opportunités uniques :</p>
      <ul>
        <li>Une population jeune et dynamique</li>
        <li>Un marché local en croissance</li>
        <li>Des secteurs porteurs (agriculture, services, technologie)</li>
        <li>Un positionnement stratégique en Afrique de l'Est</li>
      </ul>
      
      <h2>Notre rôle</h2>
      <p>Jabuka Investments s'engage à accompagner les entrepreneurs burundais dans leur parcours de croissance, en leur fournissant non seulement du capital, mais aussi l'expertise et les connexions nécessaires pour réussir.</p>
    `,
    author: "Marie-Claire Ndayishimiye",
    date: "2024-07-10",
    category: "Écosystème",
    featured: false,
  },
];

export const getFeaturedPosts = (): BlogPost[] => {
  return blogPosts.filter((p) => p.featured);
};

export const getPostById = (id: string): BlogPost | undefined => {
  return blogPosts.find((p) => p.id === id);
};

export const getPostsByCategory = (category: string): BlogPost[] => {
  return blogPosts.filter((p) => p.category === category);
};

export const getAllCategories = (): string[] => {
  return Array.from(new Set(blogPosts.map((p) => p.category)));
};

