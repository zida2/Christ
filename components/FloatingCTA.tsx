'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight
      
      // Show after scrolling 2 screens
      setIsVisible(scrollPosition > windowHeight * 2)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed bottom-8 right-8 z-50"
        >
          <motion.button
            onClick={scrollToContact}
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink rounded-full text-white font-semibold shadow-2xl overflow-hidden"
          >
            {/* Animated Background */}
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-0 bg-gradient-to-r from-cyber-pink via-cyber-blue to-cyber-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            <span className="relative z-10 flex items-center space-x-2">
              <span>{t('cta.startProject')}</span>
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>

            {/* Glow Effect */}
            <div className="absolute -inset-2 bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink opacity-50 blur-xl group-hover:opacity-100 transition-opacity duration-300 -z-10" />
          </motion.button>

          {/* Pulse Ring */}
          <motion.div
            animate={{
              scale: [1, 1.5],
              opacity: [0.5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="absolute inset-0 border-2 border-cyber-blue rounded-full"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
