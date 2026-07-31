'use client'

import { motion } from 'framer-motion'

export default function AboutSection() {
  return (
    <section id="about" className="relative py-32 overflow-hidden bg-black">
      {/* Background */}
      <div className="absolute inset-0 bg-black" />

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
              {/* Profile Image */}
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-cyber-blue/30">
                  {/* Photo placeholder - Remplacez 'gilchrist-profile.jpg' par le nom de votre fichier */}
                  <img 
                    src="/gilchrist-profile.jpg" 
                    alt="Gilchrist Compaoré"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback si l'image n'existe pas encore
                      e.currentTarget.style.display = 'none';
                      const parent = e.currentTarget.parentElement;
                      if (parent) {
                        parent.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-cyber-blue/20 via-cyber-purple/20 to-cyber-pink/20 flex items-center justify-center"><span class="text-6xl">🎬</span></div>';
                      }
                    }}
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
              </div>
              
              {/* Decorative border */}
              <div className="absolute inset-0 border-2 border-cyber-purple/20 rounded-3xl"></div>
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
              <span className="text-cyber-blue text-sm tracking-[0.3em] font-semibold">À PROPOS</span>
            </motion.div>

            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8">
              <span className="gradient-text">Gilchrist</span>
              <br />
              <span className="gradient-text">Compaoré</span>
            </h2>

            <p className="text-2xl text-white/80 mb-8 font-light">
              Vidéaste & Créateur de Contenus Visuels
            </p>

            <div className="space-y-6 text-white/70 leading-relaxed">
              <p>
                Vidéaste professionnel basé à Ouagadougou, je suis spécialisé dans le montage vidéo, 
                la création de spots publicitaires et la production de contenus visuels percutants 
                pour entreprises, artistes et organisations.
              </p>

              <p>
                Avec plus de 5 ans d&apos;expérience, j&apos;ai travaillé avec des clients prestigieux 
                au Burkina Faso et dans la sous-région. Mon objectif : transformer vos idées en vidéos 
                qui captivent et marquent les esprits.
              </p>

              <p className="text-cyber-blue font-semibold">
                &quot;Chaque projet est une opportunité de raconter une histoire unique à travers l&apos;image.&quot;
              </p>
            </div>

            {/* Skills */}
            <div className="mt-12 space-y-6">
              <h3 className="text-xl font-bold text-white mb-4">Compétences</h3>
              
              <div className="space-y-4">
                {[
                  { name: 'Premiere Pro', level: 95 },
                  { name: 'After Effects', level: 90 },
                  { name: 'DaVinci Resolve', level: 85 },
                  { name: 'Photoshop', level: 88 },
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
