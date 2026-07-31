'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const services = [
  {
    id: 1,
    title: 'Motion Design',
    description: 'Dynamic animations that bring brands to life through movement, typography, and visual storytelling.',
    icon: '◆',
    features: ['Brand Animation', 'Explainer Videos', 'UI/UX Animation', 'Logo Animation'],
  },
  {
    id: 2,
    title: '3D Animation',
    description: 'Photorealistic 3D content and abstract visual experiences using cutting-edge rendering technology.',
    icon: '◇',
    features: ['Product Visualization', 'Character Animation', 'Architectural Viz', 'Abstract Art'],
  },
  {
    id: 3,
    title: 'Visual Effects',
    description: 'Hollywood-grade VFX that seamlessly blend reality with imagination for film and advertising.',
    icon: '◈',
    features: ['Compositing', 'Green Screen', 'Particle Effects', 'Color Grading'],
  },
  {
    id: 4,
    title: 'Brand Animation',
    description: 'Complete brand identity systems brought to life through cohesive motion design languages.',
    icon: '◉',
    features: ['Brand Guidelines', 'Motion Systems', 'Social Templates', 'Style Frames'],
  },
  {
    id: 5,
    title: 'Advertisement Films',
    description: 'Cinematic commercials that captivate audiences and drive engagement across all platforms.',
    icon: '◊',
    features: ['TV Commercials', 'Digital Ads', 'Social Media', 'Viral Content'],
  },
  {
    id: 6,
    title: 'Social Media Content',
    description: 'Scroll-stopping content optimized for Instagram, TikTok, YouTube, and emerging platforms.',
    icon: '◐',
    features: ['Reels & Stories', 'Video Editing', 'Thumbnails', 'Series Production'],
  },
]

export default function ServicesSection() {
  const [activeService, setActiveService] = useState<number | null>(null)

  return (
    <section id="services" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-dark via-purple-950/10 to-cyber-dark"></div>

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
            <span className="text-cyber-purple text-sm tracking-[0.3em] font-semibold">SERVICES</span>
          </motion.div>
          
          <h2 className="text-6xl md:text-8xl font-display font-bold mb-6">
            <span className="gradient-text">What I Create</span>
          </h2>
          
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Comprehensive visual solutions for brands that dare to stand out
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setActiveService(service.id)}
              onMouseLeave={() => setActiveService(null)}
              className="group relative"
            >
              <div className="relative h-full glass rounded-2xl p-8 cursor-pointer overflow-hidden">
                {/* Background Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-cyber-blue/10 via-cyber-purple/10 to-cyber-pink/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    animate={activeService === service.id ? {
                      rotate: [0, 360],
                      scale: [1, 1.2, 1],
                    } : {}}
                    transition={{ duration: 0.8 }}
                    className="w-16 h-16 mb-6 flex items-center justify-center text-4xl gradient-text"
                  >
                    {service.icon}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyber-blue transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/60 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2">
                    {service.features.map((feature, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * i }}
                        className="flex items-center space-x-2 text-xs text-white/50"
                      >
                        <span className="w-1 h-1 bg-cyber-purple rounded-full"></span>
                        <span>{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Border Glow */}
                <motion.div
                  className="absolute inset-0 border-2 border-transparent group-hover:border-cyber-blue/50 rounded-2xl transition-all duration-500"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
