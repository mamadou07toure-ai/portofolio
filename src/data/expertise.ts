// ============================================================
// Portfolio M.TOURE — Domaines d'Expertise & Technologies
// ============================================================

import { ExpertiseDomain, Technology } from '@/types';

export const expertiseDomains: ExpertiseDomain[] = [
  {
    id: 'software-dev',
    title: 'Développement logiciel',
    description:
      'Ingénierie de solutions complètes, de l\'architecture backend aux interfaces modernes, alliant performance, scalabilité et robustesse.',
    items: [
      'Applications web modernes & performantes',
      'Applications mobiles cross-platform',
      'Architecture d\'API RESTful robustes',
      'Modélisation et optimisation de bases de données',
    ],
    icon: 'code',
  },
  {
    id: 'artificial-intelligence',
    title: 'Intelligence artificielle',
    description:
      'Conception et intégration de modèles intelligents appliqués à la résolution de problématiques réelles et à la sécurité.',
    items: [
      'Machine Learning & préparation de données',
      'Entraînement et évaluation de modèles',
      'Optimisation et intégration ONNX sur mobile',
      'Applications intelligentes & traitement automatique',
    ],
    icon: 'cpu',
  },
  {
    id: 'product-design',
    title: 'Conception de produits numériques',
    description:
      'Approche centrée utilisateur et méthodique : transformer un besoin fonctionnel en une expérience fluide et un produit viable.',
    items: [
      'Analyse rigoureuse des besoins & spécifications',
      'Conception d\'architectures fonctionnelles',
      'Prototypage rapide & tests d\'usage',
      'Design d\'interfaces épurées et ergonomiques',
    ],
    icon: 'layers',
  },
  {
    id: 'tech-entrepreneurship',
    title: 'Entrepreneuriat technologique',
    description:
      'Vision stratégique associant compréhension du marché local, innovation produit et mise en œuvre concrète sur le terrain.',
    items: [
      'Innovation et identification d\'opportunités',
      'Lancement de produits numériques déployés',
      'Gestion de projet technique de bout en bout',
      'Stratégie de passage de l\'idée à l\'impact réel',
    ],
    icon: 'rocket',
  },
];

export const technologies: Technology[] = [
  // Frontend & Mobile
  {
    name: 'React',
    logo: 'react',
    domains: ['software-dev', 'product-design'],
  },
  {
    name: 'React Native',
    logo: 'react',
    domains: ['software-dev', 'artificial-intelligence'],
  },
  {
    name: 'JavaScript',
    logo: 'javascript',
    domains: ['software-dev'],
  },
  {
    name: 'TypeScript',
    logo: 'typescript',
    domains: ['software-dev'],
  },
  // Backend & Frameworks
  {
    name: 'Python',
    logo: 'python',
    domains: ['software-dev', 'artificial-intelligence'],
  },
  {
    name: 'Django REST Framework',
    logo: 'django',
    domains: ['software-dev'],
  },
  {
    name: 'PHP',
    logo: 'php',
    domains: ['software-dev'],
  },
  {
    name: 'Laravel',
    logo: 'laravel',
    domains: ['software-dev'],
  },
  {
    name: 'Kotlin',
    logo: 'kotlin',
    domains: ['software-dev'],
  },
  {
    name: 'Java',
    logo: 'java',
    domains: ['software-dev'],
  },
  // Bases de données
  {
    name: 'PostgreSQL',
    logo: 'postgresql',
    domains: ['software-dev'],
  },
  {
    name: 'MySQL',
    logo: 'mysql',
    domains: ['software-dev'],
  },
  // Intelligence Artificielle
  {
    name: 'Machine Learning',
    logo: 'brain',
    domains: ['artificial-intelligence'],
  },
  {
    name: 'ONNX',
    logo: 'onnx',
    domains: ['artificial-intelligence'],
  },
  // DevOps & Cloud
  {
    name: 'Docker',
    logo: 'docker',
    domains: ['software-dev'],
  },
  {
    name: 'Nginx',
    logo: 'nginx',
    domains: ['software-dev'],
  },
  {
    name: 'DigitalOcean',
    logo: 'digitalocean',
    domains: ['software-dev'],
  },
  {
    name: 'Cloudinary',
    logo: 'cloudinary',
    domains: ['software-dev'],
  },
  // Versioning & Outils
  {
    name: 'Git',
    logo: 'git',
    domains: ['software-dev'],
  },
  {
    name: 'GitHub',
    logo: 'github',
    domains: ['software-dev'],
  },
];
