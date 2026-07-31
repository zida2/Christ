'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const services = [
  {
    id: 1,
    title: 'Montage Vidéo',
    description: 'Montage professionnel de vos vidéos avec effets, transitions et rythme adapté à votre message.',
    icon: '🎬',
    features: ['Montage Pro', 'Effets Visuels', 'Transitions Fluides', 'Color Grading'],
  },
  {
    id: 2,
    title: 'Spots Publicitaires',
    description: 'Création de spots TV et web percutants pour promouvoir vos produits et services.',
    icon: '📺',
    features: ['Spots TV', 'Publicités Web', 'Vidéos Facebook/Instagram', 'YouTube Ads'],
  },
  {
    id: 3,
    title: 'Vidéos Corporate',
    description: 'Vidéos de présentation d\'entreprise, témoignages clients et communication institutionnelle.',
    icon: '🏢',
    features: ['Présentation Entreprise', 'Témoignages', 'Rapports Annuels', 'Formation'],
  },
  {
    id: 4,
    title: 'Clips Musicaux',
    description: 'Réalisation et montage de clips vidéo pour artistes avec effets créatifs et color grading.',
    icon: '🎵',
    features: ['Clips Vidéo', 'Lyric Videos', 'Teasers', 'Behind The Scenes'],
  },
  {
    id: 5,
    title: 'Couverture Événements',
    description: 'Captation et montage d\'événements : mariages, conférences, festivals, cérémonies.',
    icon: '🎉',
    features: ['Mariages', 'Conférences', 'Festivals', 'Cérémonies Officielles'],
  },
  {
    id: 6,
    title: 'Vidéos Réseaux Sociaux',
    description: 'Contenus courts et percutants optimisés pour Facebook, Instagram, TikTok et YouTube.',
    icon: '📱',
    features: ['Reels Instagram', 'TikTok Videos', 'Stories', 'YouTube Shorts'],
  },
]

export default function ServicesSection() {
  const [activeService, setActiveService] = useState<number | null>(null)

  return (
    <section id="services" className="relative py-32 overflow-hidden bg-black">
      {/* Background */}
      <div className="absolute inset-0 bg-black"></div>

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
            <span className="text-cyber-purple text-sm tracking-[0.3em] font-semibold">MES SERVICES</span>
          </motion.div>
          
          <h2 className="text-6xl md:text-8xl font-display font-bold mb-6">
            <span className="gradient-text">Services</span>
          </h2>
          
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Solutions vidéo complètes pour entreprises, artistes et organisations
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
