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
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background Scene */}
      <div className="absolute inset-0">
        <Scene3D />
      </div>

      {/* Particle Field */}
      <ParticleField />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-dark/50 to-cyber-dark z-10"></div>
      <div className="absolute inset-0 bg-gradient-radial from-cyber-blue/10 via-transparent to-transparent z-10"></div>

      {/* Scan Line Effect */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <motion.div
          className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyber-blue to-transparent"
          animate={{
            top: ['0%', '100%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ opacity: 0.3 }}
        />
      </div>

      {/* Content */}
      <div className="relative z-30 container mx-auto px-6 text-center">
        {/* Logo/Name Reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateX: -20 }}
          animate={isLoaded ? { opacity: 1, scale: 1, rotateX: 0 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-8"
        >
          <div className="inline-block relative">
            <h1 className="text-7xl md:text-9xl font-display font-bold gradient-text tracking-tighter">
              MOTION
            </h1>
            <motion.div
              className="absolute -inset-4 bg-gradient-to-r from-cyber-blue/20 via-cyber-purple/20 to-cyber-pink/20 blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>
        </motion.div>

        {/* Main Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="mb-12 max-w-4xl mx-auto"
        >
          <p className="text-2xl md:text-4xl font-light leading-tight tracking-wide">
            <span className="text-white/60">I DON&apos;T CREATE </span>
            <span className="glow-blue font-semibold">MOTION</span>
            <span className="text-white/60">.</span>
            <br />
            <span className="text-white/60">I CREATE </span>
            <span className="glow-purple font-semibold">EMOTIONS</span>
            <span className="text-white/60">.</span>
          </p>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-lg md:text-xl text-white/50 mb-16 font-light tracking-wider"
        >
          Visual Experience Creator • 3D Artist • Motion Designer
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 2 }}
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
              <span>ENTER THE EXPERIENCE</span>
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
          transition={{ delay: 3 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center space-y-2 text-white/40"
          >
            <span className="text-xs tracking-widest">SCROLL</span>
            <div className="w-px h-16 bg-gradient-to-b from-cyber-blue to-transparent"></div>
          </motion.div>
        </motion.div>
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-10">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 243, 255, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 243, 255, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}></div>
      </div>
    </section>
  )
}
