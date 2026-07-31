# 🎬 Motion Designer Portfolio - Ultra Premium

Un portfolio web immersif et futuriste pour Motion Designer de niveau international.

## ✨ Caractéristiques

### 🎨 Design & Expérience
- **Écran de Chargement Animé** : Introduction spectaculaire avec barre de progression
- **Design Cyberpunk Artistique** : Interface sombre avec effets lumineux, particules et profondeur 3D
- **Animations Cinématiques** : Transitions fluides inspirées des studios Hollywood
- **Expérience 3D Interactive** : Scènes Three.js avec particules et effets WebGL
- **Cursor Personnalisé** : Double cursor avec effets de glow et mouse follower
- **Smooth Scrolling** : Navigation fluide et naturelle avec barre de progression

### 📱 Sections Premium
1. **Hero Section** - Introduction épique avec 3D et particules
2. **Video Showreel** - Présentation vidéo avec stats impressionnantes
3. **Portfolio** - 6 projets majeurs (Apple, Netflix, Nike, Tesla, Sony, Spotify)
4. **Experiments** - Galerie d'expérimentations créatives
5. **Testimonials** - Avis clients avec carousel animé
6. **About** - Présentation artistique avec skills animées
7. **Awards** - Timeline des récompenses internationales
8. **Services** - 6 services détaillés avec animations
9. **Contact** - Formulaire sophistiqué avec infos de contact

### 🚀 Fonctionnalités Avancées
- **Loading Screen** : Animation de chargement avec progression 0-100%
- **Scroll Progress** : Indicateur circulaire et barre de progression
- **Social Media Bar** : Barre latérale fixe avec liens sociaux
- **Floating CTA** : Bouton flottant "Start a Project" apparaissant au scroll
- **Mouse Follower** : Effet de lumière suivant le curseur
- **Glitch Effects** : Effets de glitch subtils sur les textes
- **Interactive Background** : Fond réagissant au mouvement de la souris
- **Testimonials Carousel** : Système de témoignages avec navigation
- **Awards Timeline** : Timeline verticale des récompenses
- **Video Showreel** : Section dédiée avec statistiques

## 🚀 Technologies

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion, GSAP
- **3D**: Three.js, React Three Fiber, Drei
- **Scrolling**: Lenis (smooth scroll)

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Build pour production
npm run build

# Lancer en production
npm start
```

## 🎨 Structure du Projet

```
├── app/
│   ├── layout.tsx       # Layout principal
│   ├── page.tsx         # Page d'accueil
│   └── globals.css      # Styles globaux
├── components/
│   ├── HeroSection.tsx
│   ├── Navigation.tsx
│   ├── PortfolioSection.tsx
│   ├── ExperimentsSection.tsx
│   ├── AboutSection.tsx
│   ├── ServicesSection.tsx
│   ├── ContactSection.tsx
│   ├── ParticleField.tsx
│   ├── Scene3D.tsx
│   └── CustomCursor.tsx
└── utils/
    └── smoothScroll.ts
```

## 🎯 Sections

1. **Hero Section** : Introduction spectaculaire avec animation 3D et particules
2. **Portfolio** : Projets présentés comme un musée digital interactif
3. **Experiments** : Expérimentations créatives et tests visuels
4. **About** : Présentation de l'artiste et compétences
5. **Services** : Gamme de services offerts
6. **Contact** : Formulaire de contact avec animations

## 🎨 Personnalisation

### Couleurs Cyber

```css
--cyber-blue: #00f3ff
--cyber-purple: #b537f2
--cyber-pink: #ff2079
--cyber-dark: #0a0a0f
```

### Ajouter des Projets

Modifiez le tableau `projects` dans `components/PortfolioSection.tsx`

## 🌐 Déploiement

Ce projet est prêt pour être déployé sur Vercel :

```bash
vercel deploy
```

## 📱 Responsive

Entièrement responsive avec breakpoints optimisés pour mobile, tablette et desktop.

## 🎭 Inspirations

- Apple Vision Pro
- Netflix intro animations
- Marvel Studios cinematic effects
- Blade Runner 2049 atmosphere
- Modern digital art galleries

---

**Créé avec passion et code** ✨
