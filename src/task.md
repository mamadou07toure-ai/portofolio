# Tâches — Portfolio M.TOURE

## Étape 1 : Scaffolding & Configuration
- [x] Initialiser le projet Vite + React + TypeScript
- [x] Installer les dépendances (react-router-dom, framer-motion, lucide-react, sass)
- [x] Configurer vite.config.ts (aliases `@/`, SCSS modern compiler)
- [x] Configurer tsconfig.app.json (paths `@/*`)
- [x] Créer l'arborescence de dossiers

## Étape 2 : Design System & Styles globaux
- [x] Variables SCSS (palette `#101010`, `#D7192D`, `#F5F5F5`, `#353535`)
- [x] Mixins responsive (mobile, tablet, laptop, desktop) et grilles
- [x] Reset CSS avec support prefers-reduced-motion
- [x] Typographie globale (Sora, Inter, JetBrains Mono via Google Fonts)
- [x] Styles globaux (textures, sections claires à 20%)
- [x] Animations keyframes

## Étape 3 : Données structurées
- [x] personal.ts (Mamadou Touré, bio, slogans, vision, textes vérifiés)
- [x] projects.ts (8 projets réels : GALLEGN, CENTAMA IA, Chatbot CI-UGANC, BananaGuard, Dev_Mapping, Smart e-Mairie, CAMO Connect, DHightZone)
- [x] expertise.ts (4 domaines + 19 technologies vérifiées)
- [x] timeline.ts (parcours 2023–2026, jalons Orange Summer Challenge 2026, UGANC, HubDigital)
- [x] navigation.ts (6 rubriques)
- [x] seo.ts (métadonnées par page)
- [x] Types TypeScript stricts

## Étape 4 : Navigation & Layout
- [x] Header (barre supérieure minimaliste + signature M.TOURE)
- [x] Menu plein écran animé et élégant
- [x] Footer premium avec copyright dynamique et liens vérifiés
- [x] PageLayout wrapper avec retour en haut automatique
- [x] App.tsx (React Router v7 + Suspense + lazy loading)

## Étape 5 : Composants d'animation
- [x] CustomCursor (curseur rouge minimaliste, désactivé sur mobile/reduced motion)
- [x] ScrollReveal (animations d'apparition subtiles via Framer Motion)

## Étape 6 : Page d'accueil (8 sections)
- [x] Hero (typographie monumentale, portrait éditorial, double CTA, bouton CV)
- [x] Introduction (fond blanc cassé, sur-titre « Au-delà du code », récit en 2 temps)
- [x] FeaturedProjects (3 majeurs + 3 secondaires avec hiérarchie visuelle)
- [x] ExpertisePreview (composition des 4 domaines)
- [x] JourneyPreview (jalons essentiels 2023–2026)
- [x] Stats (« En quelques chiffres », indicateurs réels non gonflés)
- [x] Philosophy (« Imaginer, Comprendre, Concevoir, Faire évoluer »)
- [x] CallToAction (« Créons quelque chose qui compte. »)

## Étape 7 : Page Projets
- [x] Navigation par catégories (Tous, Web, Mobile, IA, Plateformes)
- [x] Cartes projet éditoriales avec mockups haute fidélité
- [x] Interactions au survol et adaptation tactile

## Étape 8 : Page Expertise
- [x] Domaines d'intervention détaillés
- [x] Grille de 19 technologies vérifiées sans pourcentages artificiels

## Étape 9 : Page À propos
- [x] Mon histoire & vision
- [x] Formation académique UGANC (Licence 3, 2023–2026, cycle terminé)
- [x] Certifications en galerie interactive avec modale d'agrandissement
- [x] Centres d'intérêt technologiques
- [x] Bouton CV téléchargeable

## Étape 10 : Page Parcours
- [x] Timeline verticale asymétrique 2023 à 2026
- [x] Événements marquants (3e prix OSC 2026, GALLEGN, HubDigital, UGANC)
- [x] Notice de transparence professionnelle

## Étape 11 : Page Contact
- [x] Formulaire Web3Forms sans backend personnel
- [x] Validation des champs + honeypot anti-spam
- [x] Messages de succès et d'erreur
- [x] Coordonnées officielles (GitHub vérifié, placeholders réservés)

## Étape 12 : SEO & Performance
- [x] SEOHead dynamique par route
- [x] robots.txt & sitemap.xml
- [x] Favicon M.TOURE vectoriel SVG
- [x] Données structurées JSON-LD (Schema.org Person)
- [x] Code splitting par route via React.lazy
- [x] Mockups ultra-réalistes SVG (ordinateurs, smartphones, dashboards)

## Étape 13 : Vérification finale
- [ ] Build de production
- [ ] Validation responsive & interactions
