'use client'

import { useEffect, useState } from 'react'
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
import CustomCursor from '@/components/CustomCursor'
import MouseFollower from '@/components/MouseFollower'
import LoadingScreen from '@/components/LoadingScreen'
import FloatingCTA from '@/components/FloatingCTA'
import SocialMediaBar from '@/components/SocialMediaBar'
import ScrollProgress from '@/components/ScrollProgress'
import { initSmoothScroll } from '@/utils/smoothScroll'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const cleanup = initSmoothScroll()
    return cleanup
  }, [])

  return (
    <>
      <LoadingScreen onComplete={() => setIsLoading(false)} />
      {!isLoading && (
        <main className="relative">
          <CustomCursor />
          <MouseFollower />
          <ScrollProgress />
          <Navigation />
          <SocialMediaBar />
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
