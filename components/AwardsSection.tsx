'use client'

import { motion } from 'framer-motion'

const awards = [
  {
    id: 1,
    year: '2024',
    title: 'Best Motion Design',
    organization: 'Awwwards',
    category: 'Site of the Day',
    icon: '🏆',
  },
  {
    id: 2,
    year: '2023',
    title: 'Excellence in Animation',
    organization: 'FWA',
    category: 'Featured Project',
    icon: '⭐',
  },
  {
    id: 3,
    year: '2023',
    title: 'Creative Vision Award',
    organization: 'Motion Design Awards',
    category: 'Gold Winner',
    icon: '🥇',
  },
  {
    id: 4,
    year: '2022',
    title: 'Innovation in 3D',
    organization: 'The Webby Awards',
    category: 'Honoree',
    icon: '💎',
  },
  {
    id: 5,
    year: '2022',
    title: 'Visual Storytelling',
    organization: 'CSS Design Awards',
    category: 'Best UI Design',
    icon: '🎯',
  },
  {
    id: 6,
    year: '2021',
    title: 'Digital Excellence',
    organization: 'Communication Arts',
    category: 'Featured',
    icon: '✨',
  },
]

export default function AwardsSection() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-dark via-blue-950/10 to-cyber-dark" />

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
            <span className="text-cyber-pink text-sm tracking-[0.3em] font-semibold">RECOGNITION</span>
          </motion.div>
          
          <h2 className="text-6xl md:text-8xl font-display font-bold mb-6">
            <span className="gradient-text">Awards & Honors</span>
          </h2>
          
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            International recognition for excellence in motion design
          </p>
        </motion.div>

        {/* Awards Timeline */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyber-blue via-cyber-purple to-cyber-pink" />

            {/* Awards */}
            <div className="space-y-12">
              {awards.map((award, index) => (
                <motion.div
                  key={award.id}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col md:gap-16`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} text-left ml-20 md:ml-0`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="glass rounded-2xl p-8 cursor-pointer group"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className={index % 2 === 0 ? 'md:order-2' : ''}>
                          <span className="text-4xl mb-4 block">{award.icon}</span>
                          <span className="inline-block px-3 py-1 bg-cyber-blue/10 border border-cyber-blue/30 rounded-full text-xs text-cyber-blue mb-4">
                            {award.year}
                          </span>
                        </div>
                      </div>
                      
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyber-blue transition-colors duration-300">
                        {award.title}
                      </h3>
                      <p className="text-white/60 mb-2">{award.organization}</p>
                      <p className="text-sm text-cyber-purple">{award.category}</p>
                    </motion.div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-cyber-blue to-cyber-purple shadow-lg shadow-cyber-blue/50" />

                  {/* Spacer */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
