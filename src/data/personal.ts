// ============================================================
// Portfolio M.TOURE — Personal Information
// ============================================================

import { PersonalInfo, SocialLink, StatItem } from '@/types';

export const personalInfo: PersonalInfo = {
  fullName: 'Mamadou Touré',
  signature: 'M.TOURE',
  position: 'Développeur logiciel · Intelligence artificielle · Entrepreneuriat technologique',
  slogan: 'Penser autrement. Construire intelligemment. Créer avec impact.',
  complementary:
    'Je transforme les idées en solutions numériques, en associant réflexion, technologie et créativité.',
  bio: `Je suis Mamadou Touré, développeur et entrepreneur technologique. Je conçois et développe des solutions numériques en associant créativité, ingénierie et innovation, avec une ambition : transformer les idées en produits utiles qui répondent à des problèmes concrets.`,
  location: 'Guinée (Conakry)',
  availability:
    'Ouvert aux opportunités professionnelles, collaborations et projets innovants.',
  email: 'mamadou07toure@gmail.com',
  phone: '+224 621 51 18 77',
  whatsapp: '+224 621 51 18 77',
};

export const socialLinks: SocialLink[] = [
  {
    platform: 'GitHub',
    url: 'https://github.com/mamadou07toure-ai',
    icon: 'github',
  },
  {
    platform: 'WhatsApp',
    url: 'https://wa.me/224621511877',
    icon: 'message-circle',
  },
  {
    platform: 'LinkedIn',
    url: '#', // À fournir
    icon: 'linkedin',
    placeholder: true,
  },
];

export const stats: StatItem[] = [
  { label: 'Projets réalisés', value: 6 },
  { label: 'Technologies maîtrisées', value: 19 },
  { label: "Années d'informatique", value: 3, suffix: '+' },
  { label: 'Distinction obtenue', value: 1 },
];

// --- Home Page Texts ---

export const homeTexts = {
  hero: {
    greeting: 'Mamadou Touré',
    position: personalInfo.position,
    slogan: personalInfo.slogan,
    description: personalInfo.complementary,
    ctaPrimary: 'Découvrir mes projets',
    ctaSecondary: 'Me contacter',
    ctaCV: 'Télécharger mon CV',
  },
  introduction: {
    eyebrow: 'Au-delà du code',
    title: 'Je ne me contente pas d\'imaginer des solutions. Je leur donne vie.',
    paragraphs: [
      'Je suis Mamadou Touré, développeur et entrepreneur technologique. Je m\'intéresse aux problèmes qui méritent d\'être résolus et aux possibilités qu\'offre la technologie pour y répondre.',
      'De l\'exploration d\'une idée à la conception, au développement et au déploiement d\'un produit, j\'aime participer à chaque étape du processus. Mon approche associe réflexion, ingénierie et créativité pour transformer des intentions en solutions numériques concrètes.',
    ],
    signature: 'Créer avec une intention. Construire avec conviction.',
  },
  philosophy: {
    text: 'Je crois que la technologie prend tout son sens lorsqu\'elle permet de transformer des idées en solutions concrètes. Ma motivation est d\'explorer, d\'innover et de concevoir des produits capables de répondre à des problèmes réels, tout en créant un impact positif.',
    approach: ['Imaginer', 'Comprendre', 'Concevoir', 'Faire évoluer'],
  },
  cta: {
    title: 'Créons quelque chose qui compte.',
    text: 'Une idée, une ambition ou un projet ? Ouvrons la discussion.',
    button: 'Me contacter',
  },
};

// --- About Page Texts ---

export const aboutTexts = {
  story: {
    title: 'Mon histoire',
    content: personalInfo.bio,
  },
  education: {
    university: 'Université Gamal Abdel Nasser de Conakry (UGANC)',
    degree: 'Licence 3 — Développement logiciel',
    period: '2023–2026',
    status: 'Cycle terminé',
  },
  vision: {
    title: 'Ma vision',
    content:
      'Un développeur et entrepreneur technologique qui conçoit des solutions numériques pour résoudre des problèmes concrets.',
  },
  interests: [
    'Cybersécurité',
    'Recherche et innovation en IA',
    'Nouvelles technologies',
    'Entrepreneuriat technologique',
  ],
};

// --- Contact Page Texts ---

export const contactTexts = {
  title: 'Créons quelque chose qui compte.',
  subtitle: 'Une idée, une ambition ou un projet ? Ouvrons la discussion.',
  subjects: [
    'Opportunité professionnelle (emploi ou stage)',
    'Collaboration ou partenariat',
    'Projet de développement numérique',
    'Autre demande',
  ],
  success:
    'Message envoyé avec succès.\nMerci pour votre intérêt. J\'ai bien reçu votre message et reviendrai vers vous dès que possible.',
  error: 'Une erreur est survenue. Veuillez réessayer.',
};
