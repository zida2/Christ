'use client'

import { motion } from 'framer-motion'

export default function AboutSection() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-cyber-dark via-blue-950/10 to-cyber-dark"></div>
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-blue/10 rounded-full blur-[120px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left - Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-square glass rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cyber-blue/20 via-cyber-purple/20 to-cyber-pink/20"></div>
              
              {/* Animated Elements */}
              <div className="relative h-full flex items-center justify-center">
                <motion.div
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="w-64 h-64 border-2 border-cyber-blue/30 rounded-full"
                />
                <motion.div
                  animate={{
                    rotate: [360, 0],
                  }}
                  transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute w-48 h-48 border-2 border-cyber-purple/30 rounded-full"
                />
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <span className="text-cyber-blue text-sm tracking-[0.3em] font-semibold">ABOUT THE ARTIST</span>
            </motion.div>

            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8">
              <span className="gradient-text">Between technology</span>
              <br />
              <span className="text-white">and imagination,</span>
              <br />
              <span className="text-white/60">I create visual</span>
              <br />
              <span className="gradient-text">experiences.</span>
            </h2>

            <div className="space-y-6 text-white/70 leading-relaxed">
              <p>
                As a Motion Designer and 3D Artist, I specialize in crafting immersive visual narratives 
                that push the boundaries of digital storytelling. My work exists at the intersection of 
                cinema, technology, and art.
              </p>

              <p>
                With over a decade of experience working with world-leading brands, I've developed a 
                unique approach that combines technical mastery with artistic vision. Every project is 
                an opportunity to create something unforgettable.
              </p>

              <p className="text-cyber-blue font-semibold">
                &quot;I don&apos;t just animate pixels. I orchestrate emotions through motion.&quot;
              </p>
            </div>

            {/* Skills */}
            <div className="mt-12 space-y-6">
              <h3 className="text-xl font-bold text-white mb-4">Mastery</h3>
              
              <div className="space-y-4">
                {[
                  { name: 'After Effects', level: 98 },
                  { name: 'Cinema 4D', level: 95 },
                  { name: 'Blender', level: 92 },
                  { name: 'Unreal Engine', level: 88 },
                ].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-white/80">{skill.name}</span>
                      <span className="text-sm text-cyber-blue">{skill.level}%</span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
