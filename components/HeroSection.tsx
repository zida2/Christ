'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import ParticleField from './ParticleField'
import Scene3D from './Scene3D'

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-black z-10"></div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 text-center">
        {/* Logo/Name Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-5xl md:text-7xl font-display font-bold gradient-text tracking-tight">
            GILCHRIST COMPAORÉ
          </h1>
          <p className="text-xl md:text-2xl text-cyber-blue mt-4 tracking-wide">
            Vidéaste Professionnel
          </p>
        </motion.div>

        {/* Main Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-12 max-w-4xl mx-auto"
        >
          <p className="text-2xl md:text-4xl font-light leading-tight tracking-wide">
            <span className="text-white/60">Je transforme vos </span>
            <span className="glow-blue font-semibold">IDÉES</span>
            <br />
            <span className="text-white/60">en </span>
            <span className="glow-purple font-semibold">VIDÉOS PERCUTANTES</span>
          </p>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-white/50 mb-16 font-light tracking-wider"
        >
          Montage Vidéo • Spots Publicitaires • Production Vidéo • Ouagadougou, Burkina Faso
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <motion.button
            onClick={scrollToPortfolio}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-12 py-5 bg-transparent border-2 border-cyber-blue rounded-full text-lg font-semibold text-white overflow-hidden"
          >
            {/* Button Background Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
            
            <span className="relative z-10 flex items-center space-x-3">
              <span>DÉCOUVRIR MON TRAVAIL</span>
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>

            {/* Button Glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute inset-0 blur-xl bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink"></div>
            </div>
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center space-y-2 text-white/40"
          >
            <span className="text-xs tracking-widest">SCROLL</span>
            <div className="w-px h-16 bg-gradient-to-b from-cyber-blue to-transparent"></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
