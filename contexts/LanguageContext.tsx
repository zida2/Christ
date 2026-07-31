'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

type Language = 'fr' | 'en'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  fr: {
    // Hero Section
    'hero.subtitle': 'Montage Vidéo • Spots Publicitaires • Production Vidéo • Ouagadougou, Burkina Faso',
    'hero.quote1': 'Je transforme vos',
    'hero.quote2': 'IDÉES',
    'hero.quote3': 'en',
    'hero.quote4': 'VIDÉOS PERCUTANTES',
    'hero.cta': 'DÉCOUVRIR MON TRAVAIL',
    'hero.scroll': 'SCROLL',
    
    // Navigation
    'nav.home': 'Accueil',
    'nav.showreel': 'Showreel',
    'nav.portfolio': 'Portfolio',
    'nav.experiments': 'Expériences',
    'nav.testimonials': 'Témoignages',
    'nav.about': 'À Propos',
    'nav.awards': 'Récompenses',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    
    // Showreel
    'showreel.tag': 'SHOWREEL 2024',
    'showreel.title': 'Mon Showreel',
    'showreel.subtitle': 'Découvrez un aperçu de mes meilleures créations vidéo',
    'showreel.stat1': 'Projets Réalisés',
    'showreel.stat2': 'Clients Satisfaits',
    'showreel.stat3': 'Spots Publicitaires',
    'showreel.stat4': 'Années d\'Expérience',
    
    // Portfolio
    'portfolio.tag': 'MES RÉALISATIONS',
    'portfolio.title': 'Portfolio',
    'portfolio.subtitle': 'Découvrez mes créations vidéo pour entreprises et institutions au Burkina Faso',
    'portfolio.viewAll': 'Voir Tous les Projets',
    'portfolio.viewProject': 'Voir le Projet',
    'portfolio.client': 'Client',
    'portfolio.tools': 'Outils',
    
    // Services
    'services.tag': 'MES SERVICES',
    'services.title': 'Services',
    'services.subtitle': 'Solutions vidéo complètes pour entreprises, artistes et organisations',
    
    // About
    'about.tag': 'À PROPOS',
    'about.title1': 'Gilchrist',
    'about.title2': 'Compaoré',
    'about.subtitle': 'Vidéaste & Créateur de Contenus Visuels',
    'about.p1': 'Vidéaste professionnel basé à Ouagadougou, je suis spécialisé dans le montage vidéo, la création de spots publicitaires et la production de contenus visuels percutants pour entreprises, artistes et organisations.',
    'about.p2': 'Avec plus de 5 ans d\'expérience, j\'ai travaillé avec des clients prestigieux au Burkina Faso et dans la sous-région. Mon objectif : transformer vos idées en vidéos qui captivent et marquent les esprits.',
    'about.quote': 'Chaque projet est une opportunité de raconter une histoire unique à travers l\'image.',
    'about.skills': 'Compétences',
    
    // Testimonials
    'testimonials.tag': 'TÉMOIGNAGES',
    'testimonials.title': 'Avis Clients',
    'testimonials.subtitle': 'Ce que les professionnels disent de notre collaboration',
    'testimonials.trusted': 'ILS ME FONT CONFIANCE',
    
    // Awards
    'awards.tag': 'RECONNAISSANCE',
    'awards.title': 'Récompenses & Distinctions',
    'awards.subtitle': 'Reconnaissance internationale pour l\'excellence en création vidéo',
    
    // Contact
    'contact.tag': 'CONTACT',
    'contact.title1': 'Travaillons',
    'contact.title2': 'ensemble',
    'contact.subtitle': 'Prêt à donner vie à votre projet vidéo ? Contactez-moi pour discuter de vos besoins. Services disponibles à Ouagadougou et à distance.',
    'contact.name': 'Nom',
    'contact.namePlaceholder': 'Votre nom',
    'contact.email': 'Email',
    'contact.emailPlaceholder': 'votre@email.com',
    'contact.projectType': 'Type de Projet',
    'contact.selectService': 'Sélectionnez un service',
    'contact.message': 'Message',
    'contact.messagePlaceholder': 'Parlez-moi de votre projet...',
    'contact.send': 'Envoyer le Message',
    'contact.getInTouch': 'Contactez-moi',
    'contact.location': 'Localisation',
    'contact.locationValue': 'Ouagadougou, Burkina Faso',
    'contact.remoteServices': 'Services à distance disponibles',
    'contact.followMe': 'Suivez-moi',
    'contact.available': 'Disponible pour projets freelance, collaborations entreprises et ONG. Réponse sous 24-48 heures. Devis gratuit sur demande.',
    'contact.rights': '© 2024 Gilchrist Compaoré. Tous droits réservés.',
    'contact.footer': 'Vidéaste Professionnel | Ouagadougou, Burkina Faso',
    
    // Services list
    'service.videoEditing': 'Montage Vidéo',
    'service.videoEditingDesc': 'Montage professionnel de vos vidéos avec effets, transitions et rythme adapté à votre message.',
    'service.advertising': 'Spots Publicitaires',
    'service.advertisingDesc': 'Création de spots TV et web percutants pour promouvoir vos produits et services.',
    'service.corporate': 'Vidéos Corporate',
    'service.corporateDesc': 'Vidéos de présentation d\'entreprise, témoignages clients et communication institutionnelle.',
    'service.musicVideo': 'Clips Musicaux',
    'service.musicVideoDesc': 'Réalisation et montage de clips vidéo pour artistes avec effets créatifs et color grading.',
    'service.events': 'Couverture Événements',
    'service.eventsDesc': 'Captation et montage d\'événements : mariages, conférences, festivals, cérémonies.',
    'service.social': 'Vidéos Réseaux Sociaux',
    'service.socialDesc': 'Contenus courts et percutants optimisés pour Facebook, Instagram, TikTok et YouTube.',
    
    // CTA
    'cta.startProject': 'DÉMARRER UN PROJET',
  },
  en: {
    // Hero Section
    'hero.subtitle': 'Video Editing • Advertising Spots • Video Production • Ouagadougou, Burkina Faso',
    'hero.quote1': 'I transform your',
    'hero.quote2': 'IDEAS',
    'hero.quote3': 'into',
    'hero.quote4': 'POWERFUL VIDEOS',
    'hero.cta': 'DISCOVER MY WORK',
    'hero.scroll': 'SCROLL',
    
    // Navigation
    'nav.home': 'Home',
    'nav.showreel': 'Showreel',
    'nav.portfolio': 'Portfolio',
    'nav.experiments': 'Experiments',
    'nav.testimonials': 'Testimonials',
    'nav.about': 'About',
    'nav.awards': 'Awards',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    
    // Showreel
    'showreel.tag': 'SHOWREEL 2024',
    'showreel.title': 'My Showreel',
    'showreel.subtitle': 'Discover a preview of my best video creations',
    'showreel.stat1': 'Completed Projects',
    'showreel.stat2': 'Satisfied Clients',
    'showreel.stat3': 'Advertising Spots',
    'showreel.stat4': 'Years of Experience',
    
    // Portfolio
    'portfolio.tag': 'MY WORK',
    'portfolio.title': 'Portfolio',
    'portfolio.subtitle': 'Discover my video creations for companies and institutions in Burkina Faso',
    'portfolio.viewAll': 'View All Projects',
    'portfolio.viewProject': 'View Project',
    'portfolio.client': 'Client',
    'portfolio.tools': 'Tools',
    
    // Services
    'services.tag': 'MY SERVICES',
    'services.title': 'Services',
    'services.subtitle': 'Complete video solutions for businesses, artists and organizations',
    
    // About
    'about.tag': 'ABOUT',
    'about.title1': 'Gilchrist',
    'about.title2': 'Compaoré',
    'about.subtitle': 'Videographer & Visual Content Creator',
    'about.p1': 'Professional videographer based in Ouagadougou, I specialize in video editing, creating advertising spots and producing impactful visual content for businesses, artists and organizations.',
    'about.p2': 'With over 5 years of experience, I have worked with prestigious clients in Burkina Faso and the sub-region. My goal: transform your ideas into videos that captivate and leave a lasting impression.',
    'about.quote': 'Every project is an opportunity to tell a unique story through images.',
    'about.skills': 'Skills',
    
    // Testimonials
    'testimonials.tag': 'TESTIMONIALS',
    'testimonials.title': 'Client Reviews',
    'testimonials.subtitle': 'What industry professionals say about working together',
    'testimonials.trusted': 'TRUSTED BY',
    
    // Awards
    'awards.tag': 'RECOGNITION',
    'awards.title': 'Awards & Honors',
    'awards.subtitle': 'International recognition for excellence in video creation',
    
    // Contact
    'contact.tag': 'CONTACT',
    'contact.title1': 'Let\'s work',
    'contact.title2': 'together',
    'contact.subtitle': 'Ready to bring your video project to life? Contact me to discuss your needs. Services available in Ouagadougou and remotely.',
    'contact.name': 'Name',
    'contact.namePlaceholder': 'Your name',
    'contact.email': 'Email',
    'contact.emailPlaceholder': 'your@email.com',
    'contact.projectType': 'Project Type',
    'contact.selectService': 'Select a service',
    'contact.message': 'Message',
    'contact.messagePlaceholder': 'Tell me about your project...',
    'contact.send': 'Send Message',
    'contact.getInTouch': 'Get in Touch',
    'contact.location': 'Location',
    'contact.locationValue': 'Ouagadougou, Burkina Faso',
    'contact.remoteServices': 'Remote services available',
    'contact.followMe': 'Follow Me',
    'contact.available': 'Available for freelance projects, corporate collaborations and NGOs. Response within 24-48 hours. Free quote on request.',
    'contact.rights': '© 2024 Gilchrist Compaoré. All rights reserved.',
    'contact.footer': 'Professional Videographer | Ouagadougou, Burkina Faso',
    
    // Services list
    'service.videoEditing': 'Video Editing',
    'service.videoEditingDesc': 'Professional editing of your videos with effects, transitions and rhythm adapted to your message.',
    'service.advertising': 'Advertising Spots',
    'service.advertisingDesc': 'Creation of impactful TV and web spots to promote your products and services.',
    'service.corporate': 'Corporate Videos',
    'service.corporateDesc': 'Company presentation videos, client testimonials and institutional communication.',
    'service.musicVideo': 'Music Videos',
    'service.musicVideoDesc': 'Production and editing of music videos for artists with creative effects and color grading.',
    'service.events': 'Event Coverage',
    'service.eventsDesc': 'Filming and editing of events: weddings, conferences, festivals, ceremonies.',
    'service.social': 'Social Media Videos',
    'service.socialDesc': 'Short and impactful content optimized for Facebook, Instagram, TikTok and YouTube.',
    
    // CTA
    'cta.startProject': 'START A PROJECT',
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr')

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['fr']] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
