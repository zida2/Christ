'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { name: 'Home', href: '#hero' },
  { name: 'Experiments', href: '#experiments' },
  { name: 'Motion Projects', href: '#portfolio' },
  { name: 'About The Artist', href: '#about' },
  { name: 'Contact', href: '#contact' },
]

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      // Detect active section
      const sections = navItems.map(item => item.href.substring(1))
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const element = document.querySelector(href)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'py-4' : 'py-6'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className={`glass rounded-full px-8 py-4 flex items-center justify-between transition-all duration-500 ${
          isScrolled ? 'shadow-2xl' : ''
        }`}>
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-xl font-display font-bold gradient-text cursor-pointer"
          >
            MOTION<span className="text-cyber-blue">.</span>
          </motion.div>

          {/* Nav Items */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => {
              const section = item.href.substring(1)
              const isActive = activeSection === section
              
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleClick(e, item.href)}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="relative text-sm font-medium tracking-wide group"
                >
                  <span className={`transition-colors duration-300 ${
                    isActive ? 'text-cyber-blue' : 'text-white/70 group-hover:text-white'
                  }`}>
                    {item.name}
                  </span>
                  
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        exit={{ scaleX: 0 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </AnimatePresence>
                  
                  {!isActive && (
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                    />
                  )}
                </motion.a>
              )
            })}
          </div>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:block px-6 py-2 bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink rounded-full text-sm font-semibold text-white shadow-lg hover:shadow-cyber-blue/50 transition-shadow duration-300"
          >
            Let's Talk
          </motion.button>

          {/* Mobile Menu Button */}
          <button className="md:hidden">
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className="w-full h-0.5 bg-cyber-blue"></span>
              <span className="w-full h-0.5 bg-cyber-purple"></span>
              <span className="w-full h-0.5 bg-cyber-pink"></span>
            </div>
          </button>
        </div>
      </div>
    </motion.nav>
  )
}
