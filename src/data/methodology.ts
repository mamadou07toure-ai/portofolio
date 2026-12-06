// ============================================================
// Portfolio M.TOURE — Méthodologie d'Ingénierie de A à Z
// ============================================================

export interface MethodologyStep {
  number: string;
  badge: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  principles: string[];
}

export const methodologyIntro = {
  eyebrow: 'MÉTHODOLOGIE · DE A À Z',
  title: 'Comprendre, concevoir et exécuter avec rigueur.',
  subtitle:
    'Déconstruire le problème réel, architecturer une base solide et utiliser l\'IA comme accélérateur technique maîtrisé.',
  manifesto: {
    quote:
      'L\'IA ne remplace ni le discernement ni la rigueur : elle amplifie la vitesse de celui qui maîtrise son architecture.',
    author: 'Mamadou Touré',
    role: 'Développeur Logiciel & IA',
  },
};

export const methodologySteps: MethodologyStep[] = [
  {
    number: '01',
    badge: 'ANALYSE',
    title: 'Immersion & Diagnostic du Besoin',
    tagline: '« Bien poser le problème, c\'est déjà le résoudre. »',
    description:
      'Analyse du contexte réel : utilisateurs finaux, contraintes réseau et objectifs mesurables avant toute écriture de code.',
    deliverables: [
      'Diagnostic des besoins et cas d\'usage',
      'Contraintes d\'infrastructure et de sécurité',
      'Cahier des charges fonctionnel',
    ],
    principles: ['Observation terrain', 'Zéro supposition', 'Clarté fonctionnelle'],
  },
  {
    number: '02',
    badge: 'ARCHITECTURE',
    title: 'Modélisation & Choix Techniques',
    tagline: '« La structure avant le code. »',
    description:
      'Modélisation des bases de données relationnelles, définition des contrats d\'API et choix de technologies pérennes.',
    deliverables: [
      'Schémas de base de données (PostgreSQL / MySQL)',
      'Spécifications des endpoints d\'API REST',
      'Stack adaptée (React, Django, Python, Docker)',
    ],
    principles: ['Modularité', 'Sécurité par défaut', 'Scalabilité'],
  },
  {
    number: '03',
    badge: 'ACCÉLÉRATION IA',
    title: 'Développement Augmenté par l\'IA',
    tagline: '« L\'ingénieur pilote, l\'IA accélère. »',
    description:
      'Utilisation d\'outils d\'IA pour générer le code répétitif, explorer des alternatives algorithmiques et tester rapidement des hypothèses.',
    deliverables: [
      'Prototypage rapide des flux complexes',
      'Génération assistée de tests et données de test',
      'Temps réinvesti dans la logique métier critique',
    ],
    principles: ['Contrôle humain', 'Vitesse d\'exécution', 'Exploration continue'],
  },
  {
    number: '04',
    badge: 'CONTRÔLE QUALITÉ',
    title: 'Revue de Code, Tests & Sécurité',
    tagline: '« Zéro compromis sur la robustesse. »',
    description:
      'Audit ligne par ligne : typage strict TypeScript, sanitisation des entrées, gestion des cas limites et sécurisation des API.',
    deliverables: [
      'Revue de code approfondie',
      'Tests unitaires et gestion des cas limites',
      'Protection contre les failles courantes',
    ],
    principles: ['Typage strict', 'Audit systématique', 'Résilience'],
  },
  {
    number: '05',
    badge: 'PRODUCTION',
    title: 'Déploiement & Mesure d\'Impact',
    tagline: '« Du code utile entre les mains des usagers. »',
    description:
      'Conteneurisation Docker, configuration Nginx et déploiement cloud sécurisé avec monitoring actif en conditions réelles.',
    deliverables: [
      'Conteneurisation Docker & déploiement Cloud',
      'Configuration Nginx sécurisée & SSL',
      'Amélioration continue selon les retours réels',
    ],
    principles: ['Reproductibilité', 'Monitoring actif', 'Impact concret'],
  },
];
