'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const projects = [
  {
    id: 1,
    title: 'SPOT CORIS BANK',
    client: 'Coris Bank International',
    concept: 'Spot publicitaire TV 30s pour campagne services bancaires digitaux',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    category: 'Spot Publicitaire',
    color: 'from-cyber-blue to-blue-600',
    thumbnail: '/projects/coris.jpg',
  },
  {
    id: 2,
    title: 'ONATEL CORPORATE',
    client: 'Onatel',
    concept: 'Vidéo corporate présentant les services de télécommunication',
    tools: ['Premiere Pro', 'After Effects', 'Audition'],
    category: 'Vidéo Corporate',
    color: 'from-cyber-purple to-purple-600',
    thumbnail: '/projects/onatel.jpg',
  },
  {
    id: 3,
    title: 'EVENT PROMO FESPACO',
    client: 'FESPACO 2024',
    concept: 'Vidéo promotionnelle pour le festival panafricain du cinéma',
    tools: ['Premiere Pro', 'After Effects', 'Photoshop'],
    category: 'Événementiel',
    color: 'from-cyber-pink to-pink-600',
    thumbnail: '/projects/fespaco.jpg',
  },
  {
    id: 4,
    title: 'CAMPAGNE ONG',
    client: 'Plan International',
    concept: 'Vidéo de sensibilisation sur l\'éducation des jeunes filles',
    tools: ['Premiere Pro', 'After Effects', 'Illustrator'],
    category: 'ONG / Sensibilisation',
    color: 'from-green-400 to-emerald-600',
    thumbnail: '/projects/plan.jpg',
  },
  {
    id: 5,
    title: 'CLIP MUSICAL',
    client: 'Artiste Local',
    concept: 'Clip vidéo avec effets visuels et color grading professionnel',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    category: 'Clip Musical',
    color: 'from-blue-500 to-indigo-600',
    thumbnail: '/projects/music.jpg',
  },
  {
    id: 6,
    title: 'PRÉSENTATION PRODUIT',
    client: 'Entreprise Tech BF',
    concept: 'Vidéo de présentation produit avec animation motion design',
    tools: ['After Effects', 'Premiere Pro', 'Illustrator'],
    category: 'Marketing Produit',
    color: 'from-purple-500 to-pink-600',
    thumbnail: '/projects/product.jpg',
  },
]

export default function PortfolioSection() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  return (
    <section id="portfolio" className="relative py-32 overflow-hidden bg-black">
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
            <span className="text-cyber-blue text-sm tracking-[0.3em] font-semibold">MES RÉALISATIONS</span>
          </motion.div>
          
          <h2 className="text-6xl md:text-8xl font-display font-bold mb-6">
            <span className="gradient-text">Portfolio</span>
          </h2>
          
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Découvrez mes créations vidéo pour entreprises et institutions au Burkina Faso
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group relative h-[500px] cursor-pointer"
            >
              {/* Card Container */}
              <div className="relative h-full glass rounded-2xl overflow-hidden">
                {/* Thumbnail Placeholder */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-30 group-hover:opacity-50 transition-opacity duration-500`}></div>
                
                {/* Animated Grid */}
                <motion.div
                  className="absolute inset-0 opacity-20"
                  animate={hoveredProject === project.id ? { 
                    backgroundPosition: ['0% 0%', '100% 100%'] 
                  } : {}}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(0, 243, 255, 0.3) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(0, 243, 255, 0.3) 1px, transparent 1px)
                    `,
                    backgroundSize: '30px 30px',
                  }}
                />

                {/* Content */}
                <div className="relative h-full p-8 flex flex-col justify-between z-10">
                  {/* Top */}
                  <div>
                    <motion.span
                      className="inline-block px-4 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs text-white/80 mb-4"
                      whileHover={{ scale: 1.05 }}
                    >
                      {project.category}
                    </motion.span>
                  </div>

                  {/* Bottom */}
                  <div>
                    <h3 className="text-3xl font-display font-bold mb-2 gradient-text">
                      {project.title}
                    </h3>
                    
                    <p className="text-sm text-white/60 mb-4">{project.client}</p>
                    
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={hoveredProject === project.id ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm text-white/70 mb-4 leading-relaxed">
                        {project.concept}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tools.map((tool) => (
                          <span
                            key={tool}
                            className="px-3 py-1 bg-cyber-blue/10 border border-cyber-blue/30 rounded-full text-xs text-cyber-blue"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </motion.div>

                    <motion.button
                      whileHover={{ x: 5 }}
                      className="flex items-center space-x-2 text-cyber-blue text-sm font-semibold"
                    >
                      <span>View Project</span>
                      <span>→</span>
                    </motion.button>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${project.color.includes('blue') ? 'rgba(0, 243, 255, 0.2)' : project.color.includes('purple') ? 'rgba(181, 55, 242, 0.2)' : 'rgba(255, 32, 121, 0.2)'}, transparent 70%)`,
                  }}
                />
              </div>

              {/* 3D Border Effect */}
              <motion.div
                className="absolute -inset-0.5 bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink rounded-2xl opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500 -z-10"
              />
            </motion.div>
          ))}
        </div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-4 border-2 border-white/20 rounded-full text-white font-semibold hover:border-cyber-blue hover:bg-cyber-blue/10 transition-all duration-300"
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
