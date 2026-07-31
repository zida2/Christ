'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setIsComplete(true)
            setTimeout(onComplete, 800)
          }, 500)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 150)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[9999] bg-cyber-dark flex items-center justify-center"
        >
          {/* Animated Grid Background */}
          <div className="absolute inset-0 opacity-20">
            <motion.div
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%'],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="w-full h-full"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(0, 243, 255, 0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(0, 243, 255, 0.3) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px',
              }}
            />
          </div>

          <div className="relative z-10 text-center">
            {/* Logo Animation */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <h1 className="text-8xl md:text-9xl font-display font-bold gradient-text mb-4">
                M
              </h1>
              <motion.div
                animate={{
                  scaleX: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="h-1 w-32 mx-auto bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink"
              />
            </motion.div>

            {/* Progress Bar */}
            <div className="w-80 mx-auto">
              <div className="mb-4">
                <motion.p
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-white/60 text-sm tracking-widest"
                >
                  INITIALIZING EXPERIENCE
                </motion.p>
              </div>

              <div className="relative h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  className="h-full bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink"
                />
                
                {/* Glow Effect */}
                <motion.div
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
                  style={{ width: '50%' }}
                />
              </div>

              <div className="mt-4">
                <motion.p className="text-cyber-blue text-2xl font-bold font-mono">
                  {Math.floor(Math.min(progress, 100))}%
                </motion.p>
              </div>
            </div>

            {/* Loading Messages */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-12"
            >
              <motion.p
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-white/40 text-xs tracking-wider"
              >
                {progress < 30 && 'LOADING 3D ENVIRONMENTS...'}
                {progress >= 30 && progress < 60 && 'INITIALIZING PARTICLES...'}
                {progress >= 60 && progress < 90 && 'PREPARING ANIMATIONS...'}
                {progress >= 90 && 'FINALIZING...'}
              </motion.p>
            </motion.div>
          </div>

          {/* Corner Decorations */}
          {[
            'top-4 left-4',
            'top-4 right-4',
            'bottom-4 left-4',
            'bottom-4 right-4',
          ].map((position, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 * i }}
              className={`absolute ${position} w-8 h-8 border-2 border-cyber-blue/50`}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="w-full h-full"
              />
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
