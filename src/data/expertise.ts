// ============================================================
// Portfolio M.TOURE — Domaines d'Expertise & Technologies
// ============================================================

import { ExpertiseDomain, Technology } from '@/types';

export const expertiseDomains: ExpertiseDomain[] = [
  {
    id: 'software-dev',
    title: 'Développement Logiciel',
    description:
      'Architecture backend, APIs REST et applications web & mobiles scalables.',
    items: [
      'Applications web & mobiles',
      'APIs RESTful sécurisées',
      'Modélisation PostgreSQL & MySQL',
    ],
    icon: 'code',
  },
  {
    id: 'artificial-intelligence',
    title: 'Intelligence Artificielle',
    description:
      'Conception et intégration de modèles de machine learning adaptés aux besoins métiers et aux contraintes de production.',
    items: [
      'Machine Learning & classification',
      'Intégration ONNX sur mobile',
      'Traitement et analyse de données',
    ],
    icon: 'cpu',
  },
  {
    id: 'product-design',
    title: 'Architecture Produit',
    description:
      'Transformation d\'un besoin métier en une solution technique fluide et exploitable.',
    items: [
      'Spécifications techniques claires',
      'Prototypage rapide',
      'Expérience utilisateur intuitive',
    ],
    icon: 'layers',
  },
  {
    id: 'tech-entrepreneurship',
    title: 'Déploiement & Impact',
    description:
      'Mise en service réelle de solutions digitales adaptées aux réalités du terrain.',
    items: [
      'Produits en production réelle',
      'Culture de livraison rapide',
      'Gestion de projet de A à Z',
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
