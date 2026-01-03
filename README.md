# Jabuka Investments - Site Web

Site web moderne et professionnel pour Jabuka Investments, une société d'investissement basée à Bujumbura, Burundi, qui finance et accompagne le "missing middle" (PME et entrepreneurs en croissance).

## 🚀 Technologies

- **Next.js 14** - Framework React avec App Router
- **TypeScript** - Typage statique
- **Tailwind CSS** - Framework CSS utilitaire
- **Lucide React** - Icônes modernes

## 📦 Installation

1. Installer les dépendances :
```bash
npm install
```

2. Lancer le serveur de développement :
```bash
npm run dev
```

3. Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur

## 🏗️ Structure du projet

```
├── app/                    # Pages Next.js (App Router)
│   ├── layout.tsx         # Layout global
│   ├── page.tsx           # Page d'accueil
│   ├── projects/          # Pages projets
│   ├── about/             # Page à propos
│   ├── blog/              # Pages blog
│   └── contact/           # Page contact
├── components/            # Composants réutilisables
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Card.tsx
│   └── ...
├── data/                  # Données mockées
│   ├── projects.ts
│   ├── blogPosts.ts
│   └── team.ts
└── public/                # Assets statiques
```

## 📄 Pages disponibles

- **/** - Page d'accueil avec hero, approche, projets phares, etc.
- **/projects** - Liste de tous les projets avec filtres par secteur
- **/projects/[id]** - Détail d'un projet
- **/about** - À propos : mission, vision, équipe
- **/blog** - Liste des articles de blog
- **/blog/[id]** - Détail d'un article
- **/contact** - Formulaire de contact

## 🎨 Personnalisation

### Couleurs

Les couleurs sont définies dans `tailwind.config.ts` :
- **Primary** : Bleu profond (#1e40af)
- **Secondary** : Vert (#059669)
- **Accent** : Bleu clair (#0ea5e9)

### Données

Les données mockées se trouvent dans le dossier `data/` :
- `projects.ts` - Projets et entreprises
- `blogPosts.ts` - Articles de blog
- `team.ts` - Membres de l'équipe

Vous pouvez facilement remplacer ces données par des données réelles provenant d'une API ou d'un CMS.

## 🚢 Déploiement

### Build de production

```bash
npm run build
npm start
```

### Déploiement sur Vercel

Le projet est prêt à être déployé sur Vercel :

1. Connecter votre repository GitHub
2. Vercel détectera automatiquement Next.js
3. Le déploiement se fera automatiquement

## 📝 Notes

- Tous les textes sont en français
- Le design est entièrement responsive (mobile-first)
- Les images sont des placeholders - remplacez-les par vos propres images
- Le formulaire de contact est une simulation - connectez-le à un service backend réel

## 🔧 Scripts disponibles

- `npm run dev` - Démarre le serveur de développement
- `npm run build` - Crée une build de production
- `npm start` - Démarre le serveur de production
- `npm run lint` - Lance le linter ESLint

## 📞 Support

Pour toute question ou suggestion, contactez l'équipe Jabuka Investments.

---

© 2024 Jabuka Investments. Tous droits réservés.

