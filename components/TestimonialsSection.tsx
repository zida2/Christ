'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Creative Director',
    company: 'Apple',
    text: 'Working with this motion designer was transformative. The attention to detail and artistic vision brought our Vision Pro campaign to life in ways we never imagined.',
    avatar: '🎨',
  },
  {
    id: 2,
    name: 'Marcus Johnson',
    role: 'Head of Production',
    company: 'Netflix',
    text: 'Absolutely phenomenal work on our series title sequence. The cinematic quality and emotional depth exceeded all expectations. A true master of the craft.',
    avatar: '🎬',
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Brand Manager',
    company: 'Nike',
    text: 'The product reveal animation was nothing short of spectacular. This artist understands how to merge brand identity with cutting-edge visual storytelling.',
    avatar: '⚡',
  },
  {
    id: 4,
    name: 'David Park',
    role: 'VP of Design',
    company: 'Tesla',
    text: 'Innovative, precise, and visually stunning. The neural network visualization perfectly captured our AI vision. Highly recommended for any premium project.',
    avatar: '🚀',
  },
]

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-cyber-dark via-purple-950/10 to-cyber-dark" />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyber-purple/10 rounded-full blur-[150px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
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
            <span className="text-cyber-blue text-sm tracking-[0.3em] font-semibold">TESTIMONIALS</span>
          </motion.div>
          
          <h2 className="text-6xl md:text-8xl font-display font-bold mb-6">
            <span className="gradient-text">Client Reviews</span>
          </h2>
          
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            What industry leaders say about working together
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="glass rounded-3xl p-12 md:p-16 relative"
          >
            {/* Quote Icon */}
            <div className="absolute top-8 left-8 text-6xl text-cyber-blue/20 font-serif">"</div>

            {/* Content */}
            <div className="relative z-10">
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-8">
                {testimonials[activeIndex].text}
              </p>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyber-blue to-cyber-purple flex items-center justify-center text-3xl">
                  {testimonials[activeIndex].avatar}
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">
                    {testimonials[activeIndex].name}
                  </h4>
                  <p className="text-white/60 text-sm">
                    {testimonials[activeIndex].role} at {testimonials[activeIndex].company}
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative Corner */}
            <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-cyber-purple/30" />
          </motion.div>

          {/* Navigation Dots */}
          <div className="flex justify-center space-x-3 mt-8">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setActiveIndex(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? 'bg-gradient-to-r from-cyber-blue to-cyber-purple w-12'
                    : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Company Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <p className="text-center text-white/40 text-sm mb-8">TRUSTED BY</p>
          <div className="flex flex-wrap justify-center items-center gap-12">
            {['Apple', 'Netflix', 'Nike', 'Tesla', 'Sony', 'Spotify'].map((company) => (
              <motion.div
                key={company}
                whileHover={{ scale: 1.1, y: -5 }}
                className="text-white/30 hover:text-white/60 text-2xl font-bold transition-all duration-300 cursor-pointer"
              >
                {company}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
