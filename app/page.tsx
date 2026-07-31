'use client'

import { useEffect } from 'react'
import HeroSection from '@/components/HeroSection'
import Navigation from '@/components/Navigation'
import PortfolioSection from '@/components/PortfolioSection'
import ExperimentsSection from '@/components/ExperimentsSection'
import AboutSection from '@/components/AboutSection'
import ServicesSection from '@/components/ServicesSection'
import ContactSection from '@/components/ContactSection'
import CustomCursor from '@/components/CustomCursor'
import { initSmoothScroll } from '@/utils/smoothScroll'

export default function Home() {
  useEffect(() => {
    const cleanup = initSmoothScroll()
    return cleanup
  }, [])

  return (
    <main className="relative">
      <CustomCursor />
      <Navigation />
      <HeroSection />
      <PortfolioSection />
      <ExperimentsSection />
      <AboutSection />
      <ServicesSection />
      <ContactSection />
    </main>
  )
}
