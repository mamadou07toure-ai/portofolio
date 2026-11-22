# M.TOURE — THE CREATIVE ARCHITECT · RED EDITION
**Portfolio Personnel Officiel de Mamadou Touré**

Développeur logiciel · Intelligence artificielle · Entrepreneuriat technologique

> *« Penser autrement. Construire intelligemment. Créer avec impact. »*

---

## 🚀 Stack Technique

- **Framework :** React 19 + Vite 6
- **Langage :** TypeScript (strict mode)
- **Routage :** React Router v7 (multi-page statique)
- **Styles :** SCSS Modules (Design tokens, grille responsive 8px, mixins éditoriaux)
- **Animations :** Framer Motion (ScrollReveal, transitions fluides, curseur custom)
- **Typographie :** Sora (titres) + Inter (corps de texte) + JetBrains Mono (annotations)
- **Contact :** Formulaire AJAX compatible Web3Forms (sans backend, honeypot anti-spam)
- **SEO :** Balisage dynamique OpenGraph, Twitter Card, `robots.txt`, `sitemap.xml`, Schema.org `Person` JSON-LD

---

## 📁 Architecture du Code

```
src/
├── components/
│   ├── animations/
│   │   ├── CustomCursor/       # Curseur circulaire rouge interactif
│   │   └── ScrollReveal/       # Wrapper d'apparition progressive
│   ├── layout/
│   │   ├── Header/             # Barre supérieure + logo monogramme M.TOURE
│   │   ├── Menu/               # Menu plein écran animé
│   │   ├── Footer/             # Footer premium avec copyright dynamique
│   │   └── PageLayout/         # Layout wrapper commun
│   ├── seo/
│   │   └── SEOHead.tsx         # Gestionnaire SEO et Schema.org
│   └── ui/
│       ├── Button/             # Boutons primaires, secondaires, ghost, download
│       ├── Tag/                # Badges monospace
│       ├── ProjectCard/        # Cartes projets avec zoom et pills de stack
│       └── ContactForm/        # Formulaire avec validation & honeypot
├── data/
│   ├── personal.ts             # Textes, bio, vision, slogans
│   ├── projects.ts             # Les 8 projets documentés
│   ├── expertise.ts            # Les 4 domaines et 19 technologies
│   ├── timeline.ts             # Évolution chronologique 2023-2026
│   ├── navigation.ts           # 6 rubriques principales
│   └── seo.ts                  # Configuration des métadonnées
├── pages/
│   ├── Home/                   # Accueil (8 sections éditoriales complètes)
│   ├── Projects/               # Catalogue filtrable par catégories
│   ├── Expertise/              # Domaines d'intervention & clusters tech
│   ├── About/                  # Bio, UGANC, vision, galerie certifications
│   ├── Journey/                # Timeline chronologique verticale
│   └── Contact/                # Formulaire direct et canaux vérifiés
├── styles/
│   ├── _variables.scss         # Tokens (#101010, #D7192D, #F5F5F5, #353535)
│   ├── _mixins.scss            # Mixins responsive (mobile, tablet, laptop, desktop)
│   ├── _typography.scss        # Sora, Inter, JetBrains Mono
│   ├── _animations.scss        # Keyframes
│   ├── _reset.scss             # Reset CSS & reduced-motion
│   └── global.scss             # Styles globaux
└── types/
    └── index.ts                # Interfaces TypeScript
```

---

## 🛠️ Démarrage Rapide

### 1. Installation des dépendances
```bash
npm install
```

### 2. Lancer le serveur de développement
```bash
npm run dev
```

### 3. Compiler pour la production
```bash
npm run build
```

### 4. Prévisualiser le build de production
```bash
npm run preview
```

---

## ☁️ Déploiement sur Vercel

1. Créer un dépôt GitHub privé :
   ```bash
   git remote add origin https://github.com/votre-compte/portofolio-m-toure.git
   git push -u origin main
   ```
2. Importer le dépôt sur [Vercel](https://vercel.com).
3. Le fichier `vercel.json` inclus configure automatiquement les redirections SPA et la mise en cache des assets statiques.
4. (Optionnel) Ajouter la variable d'environnement `VITE_WEB3FORMS_KEY` dans le tableau de bord Vercel pour activer la réception directe des messages de contact.
