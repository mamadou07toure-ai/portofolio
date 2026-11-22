// ============================================================
// Portfolio M.TOURE — Parcours & Timeline Chronologique
// ============================================================

import { TimelineEvent } from '@/types';

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'timeline-2026',
    year: 2026,
    title: 'Maturité technique, Intelligence Artificielle & Entrepreneuriat',
    description:
      'Année charnière marquée par le déploiement de projets d\'envergure, l\'exploration avancée de l\'intelligence artificielle appliquée et le lancement d\'initiatives entrepreneuriales concrètes.',
    highlights: [
      'Finalisation du cycle de Licence 3 en Développement Logiciel à l\'UGANC.',
      '3e Prix de l\'Orange Summer Challenge 2026 avec TeamGuiTech pour le projet CENTAMA IA (conception IA & intégration mobile de détection de fraudes).',
      'Conception, développement solo et déploiement en production de GALLEGN (gallegn.com), plateforme immobilière innovante.',
      'Conception et développement de solutions à impact : BananaGuard, Chatbot CI-UGANC, Dev_Mapping et Smart e-Mairie.',
      'Lancement de l\'initiative entrepreneuriale HubDigital (solutions digitales, applications et e-commerce).',
      'Candidature au Reverse Engineering Bootcamp 2026 (UNIPOD).',
    ],
    type: 'achievement',
  },
  {
    id: 'timeline-2025',
    year: 2025,
    title: 'Approfondissement Fullstack & Architectures Modernes',
    description:
      'Maîtrise approfondie des technologies du web moderne et des architectures logicielles distribuées. Passage à la conception d\'architectures backend avec API RESTful et bases de données relationnelles.',
    highlights: [
      'Développement avec l\'écosystème React, JavaScript moderne et TypeScript.',
      'Ingénierie backend robuste avec Python, Django REST Framework, PHP et Laravel.',
      'Modélisation avancée et gestion de bases de données MySQL et PostgreSQL.',
      'Premières explorations et expérimentations dans l\'écosystème mobile avec React Native.',
    ],
    type: 'project',
  },
  {
    id: 'timeline-2024',
    year: 2024,
    title: 'Premières Réalisations Pratiques & Projets Personnels',
    description:
      'Mise en pratique des acquis théoriques à travers des projets personnels, des exercices d\'intégration et des applications fonctionnelles concrètes.',
    highlights: [
      'Conception de premiers sites web en HTML sémantique et CSS moderne.',
      'Développement de la logique algorithmique et de la rigueur de programmation.',
      'Réalisation de travaux académiques structurés et de défis de code.',
    ],
    type: 'project',
  },
  {
    id: 'timeline-2023',
    year: 2023,
    title: 'Fondations Académiques & Entrée à l\'UGANC',
    description:
      'Début du parcours universitaire à l\'Université Gamal Abdel Nasser de Conakry (UGANC) en Licence de Développement Logiciel. Immersion rigoureuse dans les sciences informatiques.',
    highlights: [
      'Apprentissage méthodique des concepts fondamentaux de l\'informatique.',
      'Algorithmique, structures de données et architecture des ordinateurs.',
      'Construction d\'une discipline d\'ingénieur et d\'une curiosité pour l\'innovation.',
    ],
    type: 'education',
  },
];

export const keyMilestones = [
  {
    badge: '2026 · Récompense',
    title: '3e Prix — Orange Summer Challenge 2026',
    team: 'TeamGuiTech · Projet CENTAMA IA',
    description:
      'Distinction nationale récompensant la conception d\'une solution mobile basée sur l\'IA pour détecter les risques d\'arnaques et fraudes téléphoniques.',
  },
  {
    badge: '2026 · Académique',
    title: 'Licence 3 — Développement Logiciel',
    team: 'Université Gamal Abdel Nasser de Conakry (UGANC)',
    description:
      'Cycle universitaire complet de 3 ans (2023-2026) axé sur le génie logiciel, le développement d\'applications et l\'ingénierie informatique.',
  },
  {
    badge: '2026 · Produit Déployé',
    title: 'GALLEGN (gallegn.com)',
    team: 'Lead Technique & Product Builder',
    description:
      'Plateforme immobilière guinéenne conçue, développée et déployée en production (Docker, Nginx, DigitalOcean, Django REST, React).',
  },
  {
    badge: '2026 · Entrepreneuriat',
    title: 'HubDigital',
    team: 'Initiative Entrepreneuriale',
    description:
      'Phase de lancement et développement d\'une offre digitale dédiée à la transformation numérique, création d\'applications et solutions web.',
  },
];
