// ============================================================
// Portfolio M.TOURE — Type Definitions
// ============================================================

// --- Projects ---

export type ProjectCategory =
  | 'all'
  | 'web'
  | 'mobile'
  | 'ai'
  | 'platform';

export interface ProjectLink {
  type: 'website' | 'github' | 'demo';
  url: string;
  label: string;
}

export interface Project {
  id: string;
  name: string;
  shortDescription: string;
  category: ProjectCategory[];
  technologies: string[];
  image: string;
  imageAlt: string;
  links: ProjectLink[];
  featured: boolean;
  order: number;
  year: number;
}

// --- Expertise ---

export interface ExpertiseDomain {
  id: string;
  title: string;
  description: string;
  items: string[];
  icon: string;
}

export interface Technology {
  name: string;
  logo: string;
  domains: string[];
}

// --- Timeline ---

export interface TimelineEvent {
  id: string;
  year: number;
  title: string;
  description: string;
  highlights?: string[];
  type: 'education' | 'project' | 'achievement' | 'entrepreneurship';
}

// --- Navigation ---

export interface NavItem {
  label: string;
  path: string;
  id: string;
}

// --- SEO ---

export interface PageSEO {
  title: string;
  description: string;
  ogImage?: string;
  ogType?: string;
  canonical?: string;
}

// --- Personal ---

export interface PersonalInfo {
  fullName: string;
  signature: string;
  position: string;
  slogan: string;
  complementary: string;
  bio: string;
  location: string;
  availability: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  placeholder?: boolean;
}

// --- Certifications ---

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  image?: string;
  placeholder: boolean;
}

// --- Contact Form ---

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

export type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

// --- Stats ---

export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
}
