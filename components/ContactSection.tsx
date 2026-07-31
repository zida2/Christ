'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  return (
    <section id="contact" className="relative py-32 overflow-hidden bg-black">
      {/* Background */}
      <div className="absolute inset-0 bg-black" />

      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <span className="text-cyber-pink text-sm tracking-[0.3em] font-semibold">CONTACT</span>
            </motion.div>

            <h2 className="text-6xl md:text-8xl font-display font-bold mb-8">
              <span className="gradient-text">Travaillons</span>
              <br />
              <span className="text-white">ensemble</span>
            </h2>

            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Prêt à donner vie à votre projet vidéo ? Contactez-moi pour discuter de vos besoins.
              Services disponibles à Ouagadougou et à distance.
            </p>
          </motion.div>

          {/* Contact Grid */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm text-white/60 mb-2">Nom</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-cyber-blue focus:outline-none transition-colors duration-300"
                    placeholder="Votre nom"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/60 mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-cyber-blue focus:outline-none transition-colors duration-300"
                    placeholder="votre@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/60 mb-2">Type de Projet</label>
                  <select
                    value={formData.project}
                    onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-cyber-blue focus:outline-none transition-colors duration-300"
                    required
                  >
                    <option value="">Sélectionnez un service</option>
                    <option value="montage-video">Montage Vidéo</option>
                    <option value="spot-publicitaire">Spot Publicitaire</option>
                    <option value="video-corporate">Vidéo Corporate</option>
                    <option value="clip-musical">Clip Musical</option>
                    <option value="evenement">Couverture Événement</option>
                    <option value="reseaux-sociaux">Vidéo Réseaux Sociaux</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-white/60 mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-cyber-blue focus:outline-none transition-colors duration-300 resize-none"
                    placeholder="Parlez-moi de votre projet..."
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-4 bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink rounded-lg text-white font-semibold shadow-lg hover:shadow-cyber-blue/50 transition-all duration-300"
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="glass rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-6 gradient-text">Contactez-moi</h3>
                
                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-white/40 mb-1">Email</p>
                    <a href="mailto:compaoregilchrist@gmail.com" className="text-white hover:text-cyber-blue transition-colors duration-300 break-all">
                      compaoregilchrist@gmail.com
                    </a>
                  </div>

                  <div>
                    <p className="text-sm text-white/40 mb-1">WhatsApp</p>
                    <a href="https://wa.me/22664938829" target="_blank" rel="noopener noreferrer" className="text-white hover:text-cyber-blue transition-colors duration-300">
                      +226 64 93 88 29
                    </a>
                  </div>

                  <div>
                    <p className="text-sm text-white/40 mb-1">Localisation</p>
                    <p className="text-white">Ouagadougou, Burkina Faso</p>
                    <p className="text-sm text-cyber-purple mt-1">Services à distance disponibles</p>
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-8">
                <h3 className="text-xl font-bold mb-4 text-white">Suivez-moi</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: 'Facebook', url: 'https://web.facebook.com/search/top?q=impact%20vision', icon: '📘' },
                    { name: 'Instagram', url: '#', icon: '📷' },
                    { name: 'YouTube', url: '#', icon: '▶️' },
                    { name: 'TikTok', url: '#', icon: '🎵' },
                  ].map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-center text-sm text-white hover:border-cyber-purple hover:text-cyber-purple transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <span>{social.icon}</span>
                      <span>{social.name}</span>
                    </motion.a>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-8">
                <p className="text-white/60 text-sm leading-relaxed">
                  Disponible pour projets freelance, collaborations entreprises et ONG. 
                  Réponse sous 24-48 heures. Devis gratuit sur demande.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center pt-16 border-t border-white/10"
          >
            <p className="text-white/40 text-sm mb-4">
              © 2024 Gilchrist Compaoré. Tous droits réservés.
            </p>
            <p className="text-white/20 text-xs">
              Vidéaste Professionnel | Ouagadougou, Burkina Faso
            </p>
          </motion.div>
        </div>
      </div>

      {/* Disappearing Elements Effect */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-blue to-transparent"
      />
    </section>
  )
}
