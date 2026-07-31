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
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-cyber-dark via-blue-950/20 to-black"></div>
        
        {/* Floating Elements */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyber-purple/20 rounded-full blur-[150px]"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-cyber-blue/20 rounded-full blur-[150px]"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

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
              <span className="gradient-text">Let's create</span>
              <br />
              <span className="text-white">something</span>
              <br />
              <span className="glow-purple">impossible.</span>
            </h2>

            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Ready to bring your vision to life? Let's collaborate and create visual experiences 
              that transcend the ordinary.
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
                  <label className="block text-sm text-white/60 mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-cyber-blue focus:outline-none transition-colors duration-300"
                    placeholder="Your name"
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
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/60 mb-2">Project Type</label>
                  <select
                    value={formData.project}
                    onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-cyber-blue focus:outline-none transition-colors duration-300"
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="motion-design">Motion Design</option>
                    <option value="3d-animation">3D Animation</option>
                    <option value="vfx">Visual Effects</option>
                    <option value="brand-animation">Brand Animation</option>
                    <option value="commercial">Advertisement Film</option>
                    <option value="social-media">Social Media Content</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-white/60 mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-cyber-blue focus:outline-none transition-colors duration-300 resize-none"
                    placeholder="Tell me about your project..."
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
                <h3 className="text-2xl font-bold mb-6 gradient-text">Get in Touch</h3>
                
                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-white/40 mb-1">Email</p>
                    <a href="mailto:hello@motionartist.com" className="text-white hover:text-cyber-blue transition-colors duration-300">
                      hello@motionartist.com
                    </a>
                  </div>

                  <div>
                    <p className="text-sm text-white/40 mb-1">Phone</p>
                    <a href="tel:+1234567890" className="text-white hover:text-cyber-blue transition-colors duration-300">
                      +1 (234) 567-890
                    </a>
                  </div>

                  <div>
                    <p className="text-sm text-white/40 mb-1">Location</p>
                    <p className="text-white">Los Angeles, CA</p>
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-8">
                <h3 className="text-xl font-bold mb-4 text-white">Follow The Journey</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: 'Behance', url: '#' },
                    { name: 'Dribbble', url: '#' },
                    { name: 'Instagram', url: '#' },
                    { name: 'Twitter', url: '#' },
                  ].map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-center text-sm text-white hover:border-cyber-purple hover:text-cyber-purple transition-all duration-300"
                    >
                      {social.name}
                    </motion.a>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-8">
                <p className="text-white/60 text-sm leading-relaxed">
                  Available for freelance projects, collaborations, and full-time opportunities. 
                  Response time: 24-48 hours.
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
              © 2024 Motion Designer. All rights reserved.
            </p>
            <p className="text-white/20 text-xs">
              Crafted with passion and code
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
