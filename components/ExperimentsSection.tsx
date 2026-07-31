'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const experiments = [
  {
    id: 1,
    title: 'Particle Morphing',
    description: 'Real-time particle system transforming into geometric shapes',
    tech: 'WebGL + GLSL Shaders',
  },
  {
    id: 2,
    title: 'Fluid Dynamics',
    description: 'Interactive liquid simulation with color mixing',
    tech: 'Three.js + Physics Engine',
  },
  {
    id: 3,
    title: 'Holographic UI',
    description: 'Futuristic interface elements with depth',
    tech: 'React + CSS 3D Transforms',
  },
  {
    id: 4,
    title: 'Neural Network Viz',
    description: 'Abstract visualization of AI learning patterns',
    tech: 'D3.js + Custom Animation',
  },
  {
    id: 5,
    title: 'Quantum Fractals',
    description: 'Recursive fractal patterns in motion',
    tech: 'Canvas API + Math.js',
  },
  {
    id: 6,
    title: 'Cyber Glitch Art',
    description: 'Digital distortion and glitch effects',
    tech: 'After Effects + JavaScript',
  },
]

export default function ExperimentsSection() {
  const [activeExperiment, setActiveExperiment] = useState<number | null>(null)

  return (
    <section id="experiments" className="relative py-32 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-cyber-dark via-purple-950/20 to-cyber-dark"></div>
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            backgroundImage: `
              linear-gradient(rgba(181, 55, 242, 0.1) 2px, transparent 2px),
              linear-gradient(90deg, rgba(181, 55, 242, 0.1) 2px, transparent 2px)
            `,
            backgroundSize: '100px 100px',
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-6"
          >
            <span className="text-cyber-purple text-sm tracking-[0.3em] font-semibold">CREATIVE UNIVERSE</span>
          </motion.div>
          
          <h2 className="text-6xl md:text-8xl font-display font-bold mb-6">
            <span className="gradient-text">Experiments</span>
          </h2>
          
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Where imagination meets technology. Personal explorations in motion, code, and visual art.
          </p>
        </motion.div>

        {/* Experiments Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiments.map((experiment, index) => (
            <motion.div
              key={experiment.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setActiveExperiment(experiment.id)}
              onMouseLeave={() => setActiveExperiment(null)}
              className="group relative"
            >
              <div className="relative h-64 glass rounded-xl overflow-hidden cursor-pointer">
                {/* Animated Background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-cyber-purple/20 via-cyber-blue/20 to-cyber-pink/20"
                  animate={activeExperiment === experiment.id ? {
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360],
                  } : {}}
                  transition={{ duration: 3, ease: 'easeInOut' }}
                />

                {/* Content */}
                <div className="relative h-full p-6 flex flex-col justify-between z-10">
                  <div className="flex-1 flex items-center justify-center">
                    <motion.div
                      animate={activeExperiment === experiment.id ? {
                        scale: [1, 1.2, 1],
                        rotate: [0, 360],
                      } : {}}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-20 h-20 border-2 border-cyber-purple rounded-lg"
                    />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{experiment.title}</h3>
                    <p className="text-sm text-white/60 mb-2">{experiment.description}</p>
                    <span className="text-xs text-cyber-purple font-mono">{experiment.tech}</span>
                  </div>
                </div>

                {/* Hover Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-cyber-purple/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-white/40 text-sm mb-6">More experiments on</p>
          <div className="flex justify-center space-x-6">
            {['Behance', 'Dribbble', 'GitHub'].map((platform) => (
              <motion.a
                key={platform}
                whileHover={{ scale: 1.1, y: -2 }}
                className="text-cyber-blue hover:text-cyber-purple transition-colors duration-300 font-semibold"
                href="#"
              >
                {platform}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
