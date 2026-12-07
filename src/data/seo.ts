// ============================================================
// Portfolio M.TOURE — Métadonnées SEO & Open Graph
// ============================================================

import { PageSEO } from '@/types';

// Domaine configurable pour la production
export const SITE_URL = 'https://mamadou-toure.mamadou07toure.workers.dev';
export const SITE_NAME = 'M.TOURE · Portfolio Officiel';

export const seoData: Record<string, PageSEO> = {
  home: {
    title: 'M.TOURE — Développeur logiciel · IA · Entrepreneuriat technologique',
    description:
      'Portfolio officiel de Mamadou Touré. Penser autrement. Construire intelligemment. Créer avec impact. Découvrez mes réalisations logicielles, projets IA et initiatives.',
    ogImage: '/assets/branding/og-image.jpg',
    ogType: 'website',
  },
  projects: {
    title: 'Projets & Réalisations — M.TOURE',
    description:
      'Découvrez les réalisations de Mamadou Touré : GALLEGN, CENTAMA IA, Chatbot CI-UGANC, BananaGuard, Dev_Mapping et Smart e-Mairie.',
    ogImage: '/assets/branding/og-image.jpg',
    ogType: 'website',
  },
  expertise: {
    title: 'Expertise & Technologies — M.TOURE',
    description:
      'Compétences en développement logiciel fullstack, intelligence artificielle, architecture logicielle et conception de produits numériques.',
    ogImage: '/assets/branding/og-image.jpg',
    ogType: 'website',
  },
  about: {
    title: 'À propos — Mamadou Touré',
    description:
      'Parcours académique à l\'UGANC, vision, histoire et convictions technologiques de Mamadou Touré, développeur et entrepreneur.',
    ogImage: '/assets/branding/og-image.jpg',
    ogType: 'profile',
  },
  journey: {
    title: 'Parcours & Timeline — M.TOURE',
    description:
      'L\'évolution de 2023 à 2026 : formation académique à l\'UGANC, Orange Summer Challenge 2026 (3e prix), déploiement de GALLEGN et HubDigital.',
    ogImage: '/assets/branding/og-image.jpg',
    ogType: 'website',
  },
  contact: {
    title: 'Contact — M.TOURE',
    description:
      'Ouvrons la discussion. Proposez une opportunité professionnelle, une collaboration ou un projet innovant à Mamadou Touré.',
    ogImage: '/assets/branding/og-image.jpg',
    ogType: 'website',
  },
};
