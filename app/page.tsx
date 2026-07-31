'use client'

import { useState } from 'react'
import HeroSection from '@/components/HeroSection'
import Navigation from '@/components/Navigation'
import PortfolioSection from '@/components/PortfolioSection'
import ExperimentsSection from '@/components/ExperimentsSection'
import AboutSection from '@/components/AboutSection'
import ServicesSection from '@/components/ServicesSection'
import VideoShowreel from '@/components/VideoShowreel'
import TestimonialsSection from '@/components/TestimonialsSection'
import AwardsSection from '@/components/AwardsSection'
import ContactSection from '@/components/ContactSection'
import LoadingScreen from '@/components/LoadingScreen'
import FloatingCTA from '@/components/FloatingCTA'
import ScrollProgress from '@/components/ScrollProgress'
import LanguageSwitcher from '@/components/LanguageSwitcher'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <>
      <LoadingScreen onComplete={() => setIsLoading(false)} />
      {!isLoading && (
        <main className="relative bg-black">
          <ScrollProgress />
          <LanguageSwitcher />
          <Navigation />
          <FloatingCTA />
          <HeroSection />
          <VideoShowreel />
          <PortfolioSection />
          <ExperimentsSection />
          <TestimonialsSection />
          <AboutSection />
          <AwardsSection />
          <ServicesSection />
          <ContactSection />
        </main>
      )}
    </>
  )
}
