'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="fixed top-24 right-8 z-50">
      <div className="glass rounded-full p-1 flex items-center space-x-1">
        <motion.button
          onClick={() => setLanguage('fr')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
            language === 'fr'
              ? 'bg-gradient-to-r from-cyber-blue to-cyber-purple text-white'
              : 'text-white/60 hover:text-white'
          }`}
        >
          🇫🇷 FR
        </motion.button>
        
        <motion.button
          onClick={() => setLanguage('en')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
            language === 'en'
              ? 'bg-gradient-to-r from-cyber-blue to-cyber-purple text-white'
              : 'text-white/60 hover:text-white'
          }`}
        >
          🇬🇧 EN
        </motion.button>
      </div>
    </div>
  )
}
