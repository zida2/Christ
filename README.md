# 🎬 Motion Designer Portfolio - Ultra Premium

Un portfolio web immersif et futuriste pour Motion Designer de niveau international.

## ✨ Caractéristiques

- **Design Cyberpunk Artistique** : Interface sombre avec effets lumineux, particules et profondeur 3D
- **Animations Cinématiques** : Transitions fluides inspirées des studios Hollywood
- **Expérience 3D Interactive** : Scènes Three.js avec particules et effets WebGL
- **Performance Optimisée** : Next.js 14 avec App Router
- **Animations Avancées** : GSAP et Framer Motion
- **Cursor Personnalisé** : Interaction futuriste unique
- **Smooth Scrolling** : Navigation fluide et naturelle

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
