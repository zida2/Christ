'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface GlitchTextProps {
  text: string
  className?: string
}

export default function GlitchText({ text, className = '' }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true)
      setTimeout(() => setIsGlitching(false), 200)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`relative inline-block ${className}`}>
      {/* Main Text */}
      <motion.span
        animate={
          isGlitching
            ? {
                x: [-2, 2, -2, 2, 0],
                opacity: [1, 0.8, 1, 0.8, 1],
              }
            : {}
        }
        transition={{ duration: 0.2 }}
        className="relative z-10"
      >
        {text}
      </motion.span>

      {/* Glitch Layers */}
      {isGlitching && (
        <>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8, x: -3 }}
            className="absolute top-0 left-0 text-cyber-blue mix-blend-screen"
            style={{ textShadow: '2px 0 red' }}
          >
            {text}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8, x: 3 }}
            className="absolute top-0 left-0 text-cyber-pink mix-blend-screen"
            style={{ textShadow: '-2px 0 blue' }}
          >
            {text}
          </motion.span>
        </>
      )}
    </div>
  )
}
