'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const projects = [
  {
    id: 1,
    title: 'QUANTUM DREAMS',
    client: 'Apple Vision Pro',
    concept: 'Immersive spatial computing experience blending reality with digital art',
    tools: ['After Effects', 'Cinema 4D', 'Unreal Engine', 'Blender'],
    category: 'Brand Experience',
    color: 'from-cyber-blue to-blue-600',
    thumbnail: '/projects/quantum.jpg',
  },
  {
    id: 2,
    title: 'NEON ODYSSEY',
    client: 'Netflix Original',
    concept: 'Cinematic title sequence for sci-fi thriller series',
    tools: ['Cinema 4D', 'After Effects', 'Premiere Pro'],
    category: 'Title Sequence',
    color: 'from-cyber-purple to-purple-600',
    thumbnail: '/projects/neon.jpg',
  },
  {
    id: 3,
    title: 'ELECTRIC SOUL',
    client: 'Nike Innovation',
    concept: 'Dynamic product reveal combining fashion and future technology',
    tools: ['Blender', 'Unreal Engine', 'After Effects'],
    category: 'Commercial',
    color: 'from-cyber-pink to-pink-600',
    thumbnail: '/projects/electric.jpg',
  },
  {
    id: 4,
    title: 'DIGITAL GENESIS',
    client: 'Tesla AI Division',
    concept: 'Abstract visualization of neural networks and machine learning',
    tools: ['Houdini', 'Cinema 4D', 'After Effects'],
    category: 'Tech Visualization',
    color: 'from-green-400 to-emerald-600',
    thumbnail: '/projects/genesis.jpg',
  },
  {
    id: 5,
    title: 'CHROME HEARTS',
    client: 'Sony PlayStation',
    concept: 'Next-gen gaming trailer with photorealistic CGI',
    tools: ['Unreal Engine', 'Maya', 'After Effects'],
    category: 'Gaming',
    color: 'from-blue-500 to-indigo-600',
    thumbnail: '/projects/chrome.jpg',
  },
  {
    id: 6,
    title: 'LIQUID MEMORIES',
    client: 'Spotify Premium',
    concept: 'Abstract music visualization using fluid dynamics',
    tools: ['Blender', 'After Effects', 'Premiere Pro'],
    category: 'Music Video',
    color: 'from-purple-500 to-pink-600',
    thumbnail: '/projects/liquid.jpg',
  },
]

export default function PortfolioSection() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  return (
    <section id="portfolio" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-dark via-cyber-dark/95 to-cyber-dark"></div>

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
            <span className="text-cyber-blue text-sm tracking-[0.3em] font-semibold">MOTION PROJECTS</span>
          </motion.div>
          
          <h2 className="text-6xl md:text-8xl font-display font-bold mb-6">
            <span className="gradient-text">Featured Work</span>
          </h2>
          
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            A collection of visual experiences crafted for world-leading brands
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
