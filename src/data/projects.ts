// ============================================================
// Portfolio M.TOURE — Données des Projets
// ============================================================

import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'gallegn',
    name: 'GALLEGN',
    shortDescription:
      'Plateforme immobilière guinéenne permettant de rechercher, publier et valoriser des maisons, appartements, terrains et locaux commerciaux.',
    category: ['all', 'web', 'mobile', 'platform'],
    technologies: [
      'React',
      'Vite',
      'React Native',
      'Python',
      'Django REST Framework',
      'PostgreSQL',
      'Docker',
      'Nginx',
      'DigitalOcean',
      'Cloudinary',
    ],
    image: '/assets/projects/gallegn.svg',
    imageAlt: 'Mockup de la plateforme immobilière GALLEGN sur ordinateur et mobile',
    links: [
      {
        type: 'website',
        url: 'https://gallegn.com/',
        label: 'Visiter le site',
      },
      {
        type: 'github',
        url: 'https://github.com/mamadou07toure07-ai/ImmoGN_Officiel',
        label: 'Code source',
      },
    ],
    featured: true,
    order: 1,
    year: 2026,
  },
  {
    id: 'centama-ia',
    name: 'CENTAMA IA',
    shortDescription:
      'Solution mobile intelligente de cybersécurité dédiée à la détection proactive des fraudes et arnaques téléphoniques (SMS et appels entrants).',
    category: ['all', 'ai', 'mobile'],
    technologies: [
      'Machine Learning',
      'Python',
      'ONNX',
      'React Native',
      'Django REST Framework',
      'PostgreSQL',
    ],
    image: '/assets/projects/centama.svg',
    imageAlt: 'Interface mobile et dashboard de détection des risques CENTAMA IA',
    links: [],
    featured: true,
    order: 2,
    year: 2026,
  },
  {
    id: 'chatbot-ci-uganc',
    name: 'Chatbot CI-UGANC',
    shortDescription:
      'Agent conversationnel intelligent conçu pour orienter, assister et répondre aux requêtes des étudiants et usagers du Centre Informatique de l\'UGANC.',
    category: ['all', 'ai', 'web'],
    technologies: [
      'Python',
      'Machine Learning',
      'React',
      'Django REST Framework',
      'PostgreSQL',
    ],
    image: '/assets/projects/chatbot-uganc.svg',
    imageAlt: 'Interface conversationnelle du Chatbot CI-UGANC',
    links: [],
    featured: true,
    order: 3,
    year: 2026,
  },
  {
    id: 'banana-guard',
    name: 'BananaGuard',
    shortDescription:
      'Application d\'assistance agronomique et de vision par ordinateur pour le diagnostic et la protection des cultures face aux pathologies végétales.',
    category: ['all', 'ai', 'mobile'],
    technologies: [
      'Python',
      'Machine Learning',
      'React Native',
      'Django REST Framework',
    ],
    image: '/assets/projects/banana-guard.svg',
    imageAlt: 'Interface de diagnostic agricole BananaGuard',
    links: [],
    featured: true,
    order: 4,
    year: 2026,
  },
  {
    id: 'dev-mapping',
    name: 'Dev_Mapping',
    shortDescription:
      'Plateforme d\'exploration et de cartographie interactive de l\'écosystème technologique et des compétences logicielles.',
    category: ['all', 'web', 'platform'],
    technologies: [
      'React',
      'TypeScript',
      'Python',
      'Django REST Framework',
      'PostgreSQL',
    ],
    image: '/assets/projects/dev-mapping.svg',
    imageAlt: 'Visualisation interactive de la cartographie Dev_Mapping',
    links: [],
    featured: true,
    order: 5,
    year: 2026,
  },
  {
    id: 'smart-e-mairie',
    name: 'Smart e-Mairie',
    shortDescription:
      'Portail de modernisation et de simplification des démarches administratives pour les collectivités locales et citoyens.',
    category: ['all', 'web', 'platform'],
    technologies: [
      'PHP',
      'Laravel',
      'MySQL',
      'JavaScript',
      'Bootstrap',
    ],
    image: '/assets/projects/smart-e-mairie.svg',
    imageAlt: 'Portail de gestion citoyenne Smart e-Mairie',
    links: [],
    featured: true,
    order: 6,
    year: 2026,
  },
  {
    id: 'camo-connect',
    name: 'CAMO Connect',
    shortDescription:
      'Solution numérique de connectivité et de facilitation des échanges entre acteurs communautaires et professionnels.',
    category: ['all', 'mobile', 'platform'],
    technologies: [
      'React Native',
      'Node.js',
      'PostgreSQL',
    ],
    image: '/assets/projects/camo-connect.svg',
    imageAlt: 'Application mobile CAMO Connect',
    links: [],
    featured: false,
    order: 7,
    year: 2025,
  },
  {
    id: 'dhightzone',
    name: 'DHightZone',
    shortDescription:
      'Espace numérique et plateforme applicative orientée services et valorisation de solutions technologiques.',
    category: ['all', 'web', 'platform'],
    technologies: [
      'React',
      'JavaScript',
      'Python',
      'Django REST Framework',
    ],
    image: '/assets/projects/dhightzone.svg',
    imageAlt: 'Plateforme web DHightZone',
    links: [],
    featured: false,
    order: 8,
    year: 2025,
  },
];

export const projectCategories = [
  { id: 'all', label: 'Tous les projets' },
  { id: 'web', label: 'Développement Web' },
  { id: 'mobile', label: 'Applications mobiles' },
  { id: 'ai', label: 'Intelligence artificielle' },
  { id: 'platform', label: 'Logiciels et plateformes' },
] as const;
