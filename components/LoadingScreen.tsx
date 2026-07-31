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
            setTimeout(onComplete, 500)
          }, 200)
          return 100
        }
        return prev + Math.random() * 25
      })
    }, 100)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center"
        >

          <div className="relative z-10 text-center">
            {/* Logo Animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-12"
            >
              <h1 className="text-8xl md:text-9xl font-display font-bold gradient-text mb-4">
                M
              </h1>
              <div className="h-1 w-32 mx-auto bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink" />
            </motion.div>

            {/* Progress Bar */}
            <div className="w-80 mx-auto">
              <div className="mb-4">
                <p className="text-white/60 text-sm tracking-widest">
                  LOADING
                </p>
              </div>

              <div className="relative h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ duration: 0.3 }}
                  className="h-full bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink"
                />
              </div>

              <div className="mt-4">
                <p className="text-cyber-blue text-2xl font-bold font-mono">
                  {Math.floor(Math.min(progress, 100))}%
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
